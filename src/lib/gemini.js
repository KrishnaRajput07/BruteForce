import { GoogleGenerativeAI } from "@google/generative-ai";
import { PYTHON_SYLLABUS } from "../data/pySyllabus.js";
import { CPP_SYLLABUS } from "../data/cppSyllabus.js";
import { JAVA_SYLLABUS } from "../data/javaSyllabus.js";
import { C_SYLLABUS } from "../data/cSyllabus.js";
import { JAVASCRIPT_SYLLABUS } from "../data/javascriptSyllabus.js";
import { MYSQL_SYLLABUS } from "../data/mysqlSyllabus.js";
// import { FAANG_QUESTION_BANK } from "../data/questionBank"; (Removed for performance)

// Initialize API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

// If we hit 429, don't keep hammering the API on every mount/reload.
// This cooldown is stored in localStorage so it survives refreshes.
const GEMINI_COOLDOWN_KEY = "gemini_cooldown_until_ms";
function getCooldownUntil() {
    try {
        const v = localStorage.getItem(GEMINI_COOLDOWN_KEY);
        const n = v ? Number(v) : 0;
        return Number.isFinite(n) ? n : 0;
    } catch {
        return 0;
    }
}
function setCooldownFor(ms) {
    try {
        localStorage.setItem(GEMINI_COOLDOWN_KEY, String(Date.now() + ms));
    } catch {
        // ignore
    }
}
function isInCooldown() {
    return Date.now() < getCooldownUntil();
}
function getRetryAfterMsFromErrorMessage(msg) {
    // Gemini often includes: "Please retry in 40.7s" or "retryDelay":"40s"
    const retryIn = msg.match(/retry in\s+([\d.]+)\s*s/i);
    if (retryIn?.[1]) return Math.max(0, Math.ceil(parseFloat(retryIn[1]) * 1000));
    const retryDelay = msg.match(/"retryDelay"\s*:\s*"(\d+)s"/i);
    if (retryDelay?.[1]) return Math.max(0, parseInt(retryDelay[1], 10) * 1000);
    return null;
}

function withTimeout(promise, ms, label = "operation") {
    let timeoutId;
    const timeout = new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
    });

    return Promise.race([
        Promise.resolve(promise).finally(() => clearTimeout(timeoutId)),
        timeout
    ]);
}

function extractJson(text) {
    if (!text) throw new Error("Empty AI response");

    // Remove common fenced code blocks.
    const cleaned = String(text)
        .replace(/```(?:json)?/gi, "")
        .replace(/```/g, "")
        .trim();

    // Fast-path: full JSON already.
    try {
        return JSON.parse(cleaned);
    } catch {
        // continue
    }

    // Try to extract the first top-level JSON array/object from mixed text.
    const firstArray = cleaned.indexOf("[");
    const lastArray = cleaned.lastIndexOf("]");
    if (firstArray !== -1 && lastArray !== -1 && lastArray > firstArray) {
        const slice = cleaned.slice(firstArray, lastArray + 1);
        return JSON.parse(slice);
    }

    const firstObj = cleaned.indexOf("{");
    const lastObj = cleaned.lastIndexOf("}");
    if (firstObj !== -1 && lastObj !== -1 && lastObj > firstObj) {
        const slice = cleaned.slice(firstObj, lastObj + 1);
        return JSON.parse(slice);
    }

    throw new Error("Could not extract JSON from AI response");
}

// --- Layer 1: Question Generation ---
export const generateTest = async (language, level, mode, topic = null, subLevel = 1) => {
    try {
        if (!API_KEY) {
            console.warn("Missing VITE_GEMINI_API_KEY. Falling back to local data.");
        }

        const isModuleMode = mode === 'module-focus';
        const qCount = isModuleMode ? 5 : 15;

        // STRATEGY: 
        // 1. AI Generation (Primary) - Ensures variety and specificity.
        // 2. Local Exact Match (Secondary) - High quality, manual overrides.
        // 3. Local Module Fallback (Tertiary) - Topic-relevant but generic level.
        // 4. Emergency Generic (Last Resort) - Language specific basics.

        // Step 1: AI Generation (If key exists & not restricted)
        if (API_KEY && !isInCooldown()) {
            try {
                console.log(`[Gemini] Attempting AI generation for ${language} / ${topic} / Level ${subLevel}`);
                const aiQuestions = await generateQuestionsWithAI(language, topic, subLevel, qCount);
                if (aiQuestions && aiQuestions.length >= qCount) {
                    return aiQuestions;
                }
            } catch (err) {
                console.warn("[Gemini] AI Generation failed, trying fallbacks.", err.message);
                // Continue to fallbacks...
            }
        }

        // Step 2: Local Exact Match (e.g. "py-mod-1-level-1")
        const localDirect = await getLocalQuestions(language, topic, subLevel, qCount, true); // true = exact only
        if (localDirect && localDirect.length > 0) {
            console.log(`[Gemini] Using local EXACT match for ${topic} L${subLevel}`);
            return localDirect;
        }

        // Step 3: Local Module Fallback (e.g. "py-mod-1-generic" or mixed)
        // We will try to find *any* questions for this module from the bank to avoid "variables" questions in "loops" module.
        const localModule = await getLocalQuestions(language, topic, subLevel, qCount, false); // false = allow fuzzy/module level
        if (localModule && localModule.length > 0) {
            console.log(`[Gemini] Using local MODULE fallback for ${topic}`);
            // Shuffle them to simulate variety?
            return localModule.sort(() => 0.5 - Math.random()).slice(0, qCount);
        }

        // Step 4: Emergency Generic
        console.warn("[Gemini] All specific sources failed. Using Emergency Fallback.");
        return getEmergencyGenericQuestions(language, qCount);

    } catch (error) {
        console.error("Gemini Critical Error:", error);
        return getEmergencyGenericQuestions(language, 5);
    }
};

// Helper for AI Call to keep main logic clean
async function generateQuestionsWithAI(language, topic, subLevel, count) {
    if (!genAI) return null;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: "v1beta" });

    let difficultyContext = "Basic concepts";
    if (subLevel >= 8) difficultyContext = "Expert, FAANG-interview level, edge cases, performance analysis";
    else if (subLevel >= 4) difficultyContext = "Intermediate, common patterns and standard library usage";

    let topicFocus = topic ? `CRITICAL: Questions must be STRICTLY about "${topic}".` : "";

    // Anti-repetition seed (using timestamp roughly) creates slight variance if prompt is cached
    const variance = Date.now() % 1000;

    const prompt = `
    You are a Senior Technical Interviewer for ${language}.
    Generate unique, non-repeating assessment questions.
    
    Target: ${language}
    Topic: "${topic || 'General'}"
    Level: ${subLevel}/10 (${difficultyContext})
    Count: ${count} questions
    
    Constraints:
    1. ${topicFocus} Do NOT ask generic questions if a topic is provided.
    2. Format: JSON Array.
    3. Mix of Theory (Multiple Choice) and Snippet Analysis.
    4. At least 1 Coding Challenge (last item).
    5. Avoid common 'Hello World' examples. Use real-world scenarios.
    
    Output JSON format:
    [
        {
            "id": ${variance},
            "type": "multiple-choice", 
            "question": "Question text...",
            "options": ["A", "B", "C", "D"],
            "correctAnswer": 0
        }
    ]
    `;

    const result = await withTimeout(
        model.generateContent(prompt),
        25000,
        "Gemini generateContent"
    );

    const text = result.response.text();
    return extractJson(text);
}

export const analyzeResult = async (language, answers, questions) => {
    return analyzeAndGenerateRoadmap(language, answers, questions);
};

export const analyzeModuleResult = async (language, topic, answers, questions) => {
    // SCORING LOGIC (NO AI REQUIRED)
    let score = 0;
    const gradingDetails = [];

    questions.forEach((q, idx) => {
        const userAns = answers[q.id] || answers[String(idx + 1)];
        let isCorrect = false;

        if (q.type === 'multiple-choice' || q.type === 'mcq') {
            isCorrect = (userAns === q.correctAnswer);
        } else if (q.type === 'theory' || q.type === 'explain') {
            const response = String(userAns || "").toLowerCase();
            const keywords = (q.keywords || q.topic || "").toLowerCase().split(/[\s,]+/);
            // Stricter Professional Check: Must contain at least one keyword AND be of sufficient length
            const hasKeywords = keywords.some(k => k.length > 3 && response.includes(k));
            isCorrect = (response.length > 15 && hasKeywords);
        } else if (q.type === 'coding') {
            const code = String(userAns || "").toLowerCase();
            // Stricter syntax checks
            const hasSyntax = code.includes('def') || code.includes('function') || code.includes('{') || code.includes('return') || code.includes('class');
            isCorrect = code.length > 25 && hasSyntax;
        }

        if (isCorrect) score++;
        gradingDetails.push({ id: q.id, correct: isCorrect });
    });

    const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
    const passed = percentage >= 25; // User Rule: 25% for 1 star (Pass), 55% for 2 stars, 100% for 3

    // Determine Stars (Generous Curve)
    let stars = 0;
    if (percentage === 100) stars = 3;
    else if (percentage >= 55) stars = 2; // Catches 4/7 (57%)
    else if (percentage >= 25) stars = 1; // Catches 2/7 (28%)

    console.log(`[Analysis] Score: ${percentage}%, Passed: ${passed}, Stars: ${stars}`);

    return {
        score: percentage,
        passed: passed,
        stars: stars,
        analysis: passed
            ? `Excellent! You scored ${percentage}% and earned ${stars} star(s).`
            : `Keep practicing! You scored ${percentage}%. You need at least 25% to pass.`,
        nextLevelRecommendation: passed ? "Proceed to the next level." : "Retry this level."
    };
}

// ... existing analyzeAndGenerateRoadmap stays the same for initial test
// ... but ensure it generates locked/unlocked statuses correctly
export const analyzeAndGenerateRoadmap = async (language, answers, questions) => {
    // PURE HARDCODED ROADMAP (NO AI)
    const langKey = language.toLowerCase();
    const syllabus = SYLLABUS[langKey] || SYLLABUS[langKey === 'js' ? 'javascript' : (langKey === 'sql' ? 'mysql' : 'python')];

    console.log(`[Roadmap] Generating hardcoded roadmap for ${language}`);

    return {
        level: 'Beginner',
        score: 0,
        roadmap: syllabus.map((m, i) => ({
            module: m.module,
            status: i === 0 ? 'unlocked' : 'locked',
            description: m.description || "Core concept mastery",
            topics: m.topics
        }))
    };
};

// --- CONSTANTS: Detailed Syllabus ---
// --- CONSTANTS: Detailed Syllabus (FAANG Path) ---
const SYLLABUS = {
    python: PYTHON_SYLLABUS,
    cpp: CPP_SYLLABUS,
    java: JAVA_SYLLABUS,
    c: C_SYLLABUS,
    javascript: JAVASCRIPT_SYLLABUS,
    mysql: MYSQL_SYLLABUS
};

// --- Dynamic Bank Loader ---
const loadQuestionBank = async (lang) => {
    try {
        switch (lang) {
            case 'python': return (await import('../data/banks/python')).pythonBank;
            case 'cpp':
            case 'c++': return (await import('../data/banks/cpp')).cppBank;
            case 'java': return (await import('../data/banks/java')).javaBank;
            case 'c': return (await import('../data/banks/c')).cBank;
            case 'javascript':
            case 'js': return (await import('../data/banks/javascript')).javascriptBank;
            case 'mysql':
            case 'sql': return (await import('../data/banks/mysql')).mysqlBank;
            default: return null;
        }
    } catch (error) {
        console.error(`Failed to load question bank for ${lang}:`, error);
        return null;
    }
};

// --- LOCAL DATA LOOKUP (Curated Only) ---
// Returns questions ONLY if a specific level bank exists.
// --- LOCAL DATA LOOKUP (Curated Only) ---
// Returns questions ONLY if a specific level bank exists.
export async function getLocalQuestions(language, topic = null, subLevel = 1, requestedCount = 5, exactOnly = true) {
    const lang = language.toLowerCase();

    // 1. Load Bank
    const bank = await loadQuestionBank(lang);
    if (!bank) return null;

    // 2. Find Module ID from Syllabus
    // We need the ID like "py-mod-1" to look up "py-mod-1-level-1" in the bank.
    let syllabusSearch = SYLLABUS[lang] || SYLLABUS[lang === 'js' ? 'javascript' : (lang === 'sql' ? 'mysql' : 'python')];
    const moduleData = syllabusSearch.find(m => m.module === topic);

    if (moduleData) {
        // A. Exact Match Search
        const levelKey = `${moduleData.id}-level-${subLevel}`;
        if (bank[levelKey]) {
            return bank[levelKey]; // Return exact curated list
        }

        // B. Fuzzy/Module Fallback Search (If allowed)
        if (!exactOnly) {
            // Aggregate ALL questions from this module (all levels)
            // keys go from "py-mod-1-level-1" to "py-mod-1-level-10"
            let pool = [];
            for (let i = 1; i <= 10; i++) {
                const k = `${moduleData.id}-level-${i}`;
                if (bank[k]) {
                    pool = [...pool, ...bank[k]];
                }
            }

            // Should also check if there's a generic "py-mod-1-generic" or similar if we add it later
            if (bank[`${moduleData.id}-generic`]) {
                pool = [...pool, ...bank[`${moduleData.id}-generic`]];
            }

            if (pool.length > 0) {
                // Return random subset
                return pool.sort(() => 0.5 - Math.random()).slice(0, requestedCount);
            }
        }
    }

    return null; // No local match found
}

// --- EMERGENCY FALLBACK (Generic) ---
// Used only if AI fails and no local data exists.
function getEmergencyGenericQuestions(language, count) {
    console.log(`[Gemini] Using emergency generic fallback for ${language}`);
    const key = language.toLowerCase();

    // 1. PYTHON Fallback
    if (key === 'python' || key === 'py') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Which variable name is valid?", options: ["var_name", "2var", "var-name", "@var"], correctAnswer: 0, difficulty: "easy" },
            { id: 2, type: "multiple-choice", question: "What is an infinite loop?", options: ["Loop that never ends", "Big loop", "Recursion", "None"], correctAnswer: 0, difficulty: "easy" },
            { id: 3, type: "multiple-choice", question: "Which is a boolean value?", options: ["True", "10", "'true'", "None"], correctAnswer: 0, difficulty: "easy" },
            { id: 4, type: "multiple-choice", question: "Index of first element in array?", options: ["0", "1", "-1", "2"], correctAnswer: 0, difficulty: "easy" },
            { id: 5, type: "coding", question: "Write a function to return true.", starterCode: "def check():\n    return True" },
            { id: 6, type: "multiple-choice", question: "What is a function?", options: ["Reusable code block", "Variable", "Loop", "Class"], correctAnswer: 0 },
            { id: 7, type: "multiple-choice", question: "Value of 5 + 2 * 3?", options: ["11", "21", "10", "13"], correctAnswer: 0 },
            { id: 8, type: "multiple-choice", question: "String delimiter?", options: ["Quotes", "Brackets", "Parens", "Slashes"], correctAnswer: 0 },
            { id: 9, type: "coding", question: "Print 'Hello'", starterCode: "print('Hello')" },
            { id: 10, type: "multiple-choice", question: "Is 10 > 5?", options: ["True", "False", "Error", "None"], correctAnswer: 0 }
        ];
        return pool.slice(0, count);
    }

    // 2. JAVASCRIPT Fallback
    if (key === 'javascript' || key === 'js') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Which keyword implies re-assignable variable?", options: ["let", "const", "final", "static"], correctAnswer: 0 },
            { id: 2, type: "multiple-choice", question: "What is `typeof []`?", options: ["array", "object", "list", "undefined"], correctAnswer: 1 },
            { id: 3, type: "multiple-choice", question: "What is NaN?", options: ["Not a Number", "Null", "Negative", "None"], correctAnswer: 0 },
            { id: 4, type: "coding", question: "Log 'Hello' to console", starterCode: "console.log('Hello');" },
            { id: 5, type: "multiple-choice", question: "Which symbol is for strict equality?", options: ["==", "===", "=", "!=="], correctAnswer: 1 }
        ];
        return pool.slice(0, count);
    }

    // 3. MYSQL Fallback
    if (key === 'mysql' || key === 'sql') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Command to retrieve data?", options: ["GET", "FETCH", "SELECT", "READ"], correctAnswer: 2 },
            { id: 2, type: "multiple-choice", question: "Which clause filters rows?", options: ["WHERE", "FILTER", "HAVING", "LIMIT"], correctAnswer: 0 },
            { id: 3, type: "multiple-choice", question: "Unique identifier for a row?", options: ["Key", "Primary Key", "Index", "Id"], correctAnswer: 1 },
            { id: 4, type: "coding", question: "Select all from users table", starterCode: "SELECT * FROM users;" },
            { id: 5, type: "multiple-choice", question: "How to sort results?", options: ["ORDER BY", "SORT BY", "GROUP BY", "ALIGN"], correctAnswer: 0 }
        ];
        return pool.slice(0, count);
    }

    // 4. C++ Fallback
    if (key === 'cpp' || key === 'c++') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Entry point of C++ program?", options: ["start()", "main()", "init()", "run()"], correctAnswer: 1 },
            { id: 2, type: "multiple-choice", question: "Header for input/output?", options: ["<iostream>", "<stdio.h>", "<io.h>", "<stream>"], correctAnswer: 0 },
            { id: 3, type: "coding", question: "Print 'Hello'", starterCode: "cout << \"Hello\";" },
            { id: 4, type: "multiple-choice", question: "How to declare an integer?", options: ["int", "Int", "integer", "num"], correctAnswer: 0 },
            { id: 5, type: "multiple-choice", question: "Operator for pointer dereference?", options: ["&", "*", "->", "."], correctAnswer: 1 }
        ];
        return pool.slice(0, count);
    }

    // 5. JAVA Fallback (New)
    if (key === 'java') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Entry point of Java application?", options: ["main method", "start()", "init()", "class Main"], correctAnswer: 0 },
            { id: 2, type: "multiple-choice", question: "Platform independence is achieved via?", options: ["Bytecode & JVM", "Source code", "EXE files", "Browser"], correctAnswer: 0 },
            { id: 3, type: "coding", question: "Print 'Hello' in Java", starterCode: "System.out.println(\"Hello\");" },
            { id: 4, type: "multiple-choice", question: "Base class of all classes?", options: ["Object", "Class", "Root", "Super"], correctAnswer: 0 },
            { id: 5, type: "multiple-choice", question: "Keyword to inherit a class?", options: ["extends", "implements", "inherits", "super"], correctAnswer: 0 }
        ];
        return pool.slice(0, count);
    }

    // 6. C Language Fallback (New)
    if (key === 'c') {
        const pool = [
            { id: 1, type: "multiple-choice", question: "Standard input/output header?", options: ["<stdio.h>", "<iostream>", "<conio.h>", "<stdlib.h>"], correctAnswer: 0 },
            { id: 2, type: "multiple-choice", question: "Correct format specifier for int?", options: ["%d", "%f", "%c", "%s"], correctAnswer: 0 },
            { id: 3, type: "coding", question: "Print 'Hello' in C", starterCode: "printf(\"Hello\");" },
            { id: 4, type: "multiple-choice", question: "Operator to get address of variable?", options: ["&", "*", "->", "@"], correctAnswer: 0 },
            { id: 5, type: "multiple-choice", question: "Size of char in C?", options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], correctAnswer: 0 }
        ];
        return pool.slice(0, count);
    }

    // Default Fallback (Generic Coding)
    return [
        { id: 1, type: "multiple-choice", question: "What is a variable?", options: ["Stored value", "Loop", "Function", "Class"], correctAnswer: 0 },
        { id: 2, type: "multiple-choice", question: "Binary for 2?", options: ["10", "01", "11", "100"], correctAnswer: 0 },
        { id: 3, type: "coding", question: "Define a function.", starterCode: "// write code here" },
        { id: 4, type: "multiple-choice", question: "What is a bug?", options: ["Error", "Feature", "Insect", "Tool"], correctAnswer: 0 },
        { id: 5, type: "multiple-choice", question: "Extension for Python?", options: [".py", ".java", ".js", ".cpp"], correctAnswer: 0 }
    ].slice(0, count);
}

