// Test script to verify the NEW API key with v1 endpoint directly
const https = require('https');

// IMPORTANT: do not hardcode API keys in repo.
// Usage (PowerShell):
//   $env:GEMINI_API_KEY="YOUR_KEY"
//   node test-fetch.cjs
const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY env var");
    process.exit(1);
}
const MODEL = "gemini-2.0-flash";
const URL = `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${API_KEY}`;

function testFetch() {
    console.log(`Testing v1 endpoint for ${MODEL}...`);
    const data = JSON.stringify({
        contents: [{
            parts: [{ text: "Hello" }]
        }]
    });

    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    const req = https.request(URL, options, (res) => {
        let responseData = '';
        res.on('data', (chunk) => {
            responseData += chunk;
        });
        res.on('end', () => {
            if (res.statusCode === 200) {
                console.log("✅ Success with v1 endpoint!");
                console.log(responseData.substring(0, 200) + "...");
            } else {
                console.log(`❌ Failure with v1 endpoint (Status: ${res.statusCode}):`);
                console.log(responseData);
            }
        });
    });

    req.on('error', (e) => {
        console.log("❌ Request error:", e.message);
    });

    req.write(data);
    req.end();
}

testFetch();
