import { generateTest } from './src/lib/gemini.js';

async function verify() {
    console.log("--- 🕵️ Verifying C++ Assessment (Full) ---");
    const cppAssessment = await generateTest('cpp', 'Beginner', 'full-assessment');
    console.log("Q1:", cppAssessment[0]?.question);
    console.log("Count:", cppAssessment.length);

    console.log("\n--- 🕵️ Verifying Python Assessment (Full) ---");
    const pyAssessment = await generateTest('python', 'Beginner', 'full-assessment');
    console.log("Q1:", pyAssessment[0]?.question);
    console.log("Count:", pyAssessment.length);

    console.log("\n--- 🕵️ Verifying C++ Module (Memory) ---");
    const cppModule = await generateTest('cpp', 'Intermediate', 'module-focus', 'Memory Mastery (Pointers & Refs)');
    console.log("Q1:", cppModule[0]?.question);
    console.log("Count:", cppModule.length);
}

verify().catch(console.error);
