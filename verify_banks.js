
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

console.log("=== SYLLABUS TO BANK KEY VERIFICATION ===");

Object.keys(syllabi).forEach(lang => {
    console.log(`\nChecking ${lang.toUpperCase()}...`);
    const syllabus = syllabi[lang];
    const bank = banks[lang] || {};
    let missingCount = 0;
    let foundCount = 0;

    syllabus.forEach(module => {
        const modId = module.id;
        // Check levels 1-10
        for (let i = 1; i <= 10; i++) {
            const expectedKey = `${modId}-level-${i}`;
            if (bank[expectedKey]) {
                const qCount = bank[expectedKey].length;
                // console.log(`  [OK] ${expectedKey}: ${qCount} questions`);
                foundCount++;
            } else {
                console.log(`  [MISSING] ${expectedKey}`);
                missingCount++;
            }
        }
    });

    console.log(`> SUMMARY for ${lang}: Found ${foundCount} keys. Missing ${missingCount} keys.`);
});
