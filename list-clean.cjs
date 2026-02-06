// Cleanly list model names
const https = require('https');

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node list-clean.cjs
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
        const body = JSON.parse(data);
        if (body.models) {
            console.log("AVAILABLE MODELS:");
            body.models.forEach(m => console.log(`- ${m.name}`));
        } else {
            console.log("No models found or error:", data);
        }
    });
});
