// Script to list available models via v1 endpoint directly
const https = require('https');

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node list-models-direct.cjs
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const URL = `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`;

const fs = require('fs');

function listModels() {
    console.log(`Listing available models...`);

    https.get(URL, (res) => {
        let responseData = '';
        res.on('data', (chunk) => {
            responseData += chunk;
        });
        res.on('end', () => {
            if (res.statusCode === 200) {
                console.log("✅ Success! Writing to available_models_list.json");
                fs.writeFileSync('available_models_list.json', responseData);
            } else {
                console.log(`❌ Failure (Status: ${res.statusCode}):`);
                console.log(responseData);
            }
        });
    }).on('error', (e) => {
        console.log("❌ Request error:", e.message);
    });
}

listModels();
