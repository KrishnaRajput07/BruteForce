// Test script to verify Gemini API key and available models
import { GoogleGenerativeAI } from "@google/generative-ai";

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node test-api.js
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const genAI = new GoogleGenerativeAI(API_KEY);

async function testAPI() {
    console.log("Testing Gemini API...\n");

    // Try different model names
    const modelsToTest = [
        "gemini-pro",
        "gemini-1.5-flash",
        "gemini-1.5-flash-latest",
        "models/gemini-1.5-flash",
        "models/gemini-pro"
    ];

    for (const modelName of modelsToTest) {
        try {
            console.log(`\nTrying model: ${modelName}`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Say hello");
            const text = result.response.text();
            console.log(`✅ SUCCESS with ${modelName}`);
            console.log(`Response: ${text.substring(0, 50)}...`);
            break; // Stop after first success
        } catch (error) {
            console.log(`❌ FAILED with ${modelName}`);
            console.log(`Error: ${error.message}`);
        }
    }
}

testAPI();
