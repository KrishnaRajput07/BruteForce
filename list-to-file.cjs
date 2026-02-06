// List models and write to file using FS
const https = require('https');
const fs = require('fs');

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node list-to-file.cjs
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const URL = `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`;

https.get(URL, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        fs.writeFileSync('available_models.json', data);
        console.log("Successfully wrote models to available_models.json");
    });
});
