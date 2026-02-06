// Test script to verify the NEW Gemini API key
import { GoogleGenerativeAI } from "@google/generative-ai";

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node test-new-key.js
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const genAI = new GoogleGenerativeAI(API_KEY);

async function testAPI() {
    const models = [
        "gemini-1.5-flash",
        "gemini-1.5-flash-latest",
        "gemini-1.5-pro",
        "gemini-pro"
    ];

    console.log("Testing with NEW API KEY...");
    for (const m of models) {
        try {
            console.log(`Testing model: ${m}`);
            const model = genAI.getGenerativeModel({ model: m });
            const result = await model.generateContent("Hello, world!");
            console.log(`✅ Success with ${m}: ${result.response.text().substring(0, 30)}...`);
        } catch (e) {
            console.log(`❌ Failure with ${m}: ${e.message}`);
        }
    }
}

testAPI();
