import { generateTest } from './src/lib/gemini.js';

async function verify() {
    console.log("Verifying integrated Gemini generation with gemini-2.5-flash...");
    try {
        const questions = await generateTest('python', 'Intermediate', 'module-focus', 'Variables', 1);
        if (questions && questions.length > 0) {
            console.log("✅ SUCCESS: Questions generated!");
            console.log("Question Count:", questions.length);
            console.log("Sample Question:", questions[0].question);
        } else {
            console.log("❌ FAILED: No questions generated.");
        }
    } catch (e) {
        console.error("❌ ERROR during verification:", e.message);
    }
}
verify();
