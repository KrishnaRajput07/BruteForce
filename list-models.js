// Script to list available models for the NEW API key
import { GoogleGenerativeAI } from "@google/generative-ai";

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node list-models.js
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
    console.log("Listing models...");
    try {
        // The listModels method is on the genAI object in some versions, 
        // but for @google/generative-ai it might be different.
        // Actually, the current SDK version might not have a direct listModels on genAI.
        // It's usually part of the genAI.getGenerativeModel({ model: "..." }) 
        // but that's for a specific model.

        // Let's try to fetch model info if possible.
        // Alternatively, let's try a different initialization.

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        console.log("Model object created. Attempting a simple request...");
        const result = await model.generateContent("test");
        console.log("Success!");
    } catch (e) {
        console.log("Error details:", JSON.stringify(e, null, 2));
    }
}

listModels();
