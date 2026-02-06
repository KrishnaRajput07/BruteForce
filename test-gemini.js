
import { generateTest } from './src/lib/gemini.js';

async function test() {
    console.log("Testing Gemini Generation...");
    try {
        const questions = await generateTest('python', 'Intermediate', 'module-focus', 'Variables', 1);
        console.log("Questions length:", questions?.length);
        console.log("First question:", questions?.[0]?.question);
        if (questions && questions.length > 0) {
            console.log("SUCCESS");
        } else {
            console.log("FAILED - Empty questions");
        }
    } catch (e) {
        console.error("FAILED - Error:", e);
    }
}

test();
