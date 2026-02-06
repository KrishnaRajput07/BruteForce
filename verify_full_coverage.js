
import { PYTHON_SYLLABUS } from './src/data/pySyllabus.js';
import { C_SYLLABUS } from './src/data/cSyllabus.js';
import { CPP_SYLLABUS } from './src/data/cppSyllabus.js';
import { JAVA_SYLLABUS } from './src/data/javaSyllabus.js';
import { JAVASCRIPT_SYLLABUS } from './src/data/javascriptSyllabus.js';
import { MYSQL_SYLLABUS } from './src/data/mysqlSyllabus.js';

import { pythonBank } from './src/data/banks/python.js';
import { cBank } from './src/data/banks/c.js';
import { cppBank } from './src/data/banks/cpp.js';
import { javaBank } from './src/data/banks/java.js';
import { javascriptBank } from './src/data/banks/javascript.js';
import { mysqlBank } from './src/data/banks/mysql.js';

const syllabi = {
    python: PYTHON_SYLLABUS,
    c: C_SYLLABUS,
    cpp: CPP_SYLLABUS,
    java: JAVA_SYLLABUS,
    javascript: JAVASCRIPT_SYLLABUS,
    mysql: MYSQL_SYLLABUS
};

const banks = {
    python: pythonBank,
    c: cBank,
    cpp: cppBank,
    java: javaBank,
    javascript: javascriptBank,
    mysql: mysqlBank
};

console.log("=== FULL SYLLABUS COVERAGE AUDIT ===");

function checkModuleCoverage(lang, module, bank) {
    const modId = module.id;
    let exactMatches = 0;
    let fallbackAvailable = false;
    let deadLevels = [];

    // Check if ANY questions exist for this module (Fallback Capability)
    let totalQuestionsInModule = 0;
    for (let i = 1; i <= 10; i++) {
        const key = `${modId}-level-${i}`;
        if (bank[key]) totalQuestionsInModule += bank[key].length;
    }
    if (totalQuestionsInModule > 0) fallbackAvailable = true;

    // Check Exact Levels
    for (let i = 1; i <= 10; i++) {
        const key = `${modId}-level-${i}`;
        if (bank[key] && bank[key].length > 0) {
            exactMatches++;
        } else {
            // If no exact match, do we have fallback?
            if (!fallbackAvailable) {
                deadLevels.push(i);
            }
        }
    }

    return { exactMatches, fallbackAvailable, deadLevels };
}

Object.keys(syllabi).forEach(lang => {
    console.log(`\nChecking Language: ${lang.toUpperCase()}`);
    const syllabus = syllabi[lang];
    const bank = banks[lang] || {};

    let langIssues = 0;

    syllabus.forEach(module => {
        const { exactMatches, fallbackAvailable, deadLevels } = checkModuleCoverage(lang, module, bank);

        let status = "✅ OK";
        if (deadLevels.length > 0) {
            status = "❌ BROKEN";
            langIssues++;
            console.log(`  [${module.module}] Status: ${status}`);
            console.log(`    - Exact Matches: ${exactMatches}/10`);
            console.log(`    - Fallback Available: ${fallbackAvailable ? "YES" : "NO"}`);
            console.log(`    - DEAD LEVELS (No AI + No Local): ${deadLevels.join(", ")}`);
        } else if (exactMatches < 10 && fallbackAvailable) {
            status = "⚠️  FALLBACK RELIANT";
            // console.log(`  [${module.module}] Status: ${status} (Only ${exactMatches} exact levels)`);
        }
    });

    if (langIssues === 0) {
        console.log(`  >> All modules functional (either exact or fallback).`);
    } else {
        console.log(`  >> FOUND ${langIssues} BROKEN MODULES.`);
    }
});
