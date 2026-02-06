const https = require('https');
const API_KEY = process.env.GEMINI_API_KEY;
const models = [
    "gemini-1.5-flash",
    "gemini-1.5-flash-8b",
    "gemini-1.5-pro",
    "gemini-2.0-flash",
    "gemini-2.0-flash-lite",
    "gemini-pro"
];

async function testModel(model) {
    return new Promise((resolve) => {
        const URL = `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${API_KEY}`;
        const data = JSON.stringify({
            contents: [{ parts: [{ text: "Hi" }] }]
        });
        const options = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': data.length }
        };
        const req = https.request(URL, options, (res) => {
            let body = '';
            res.on('data', (d) => body += d);
            res.on('end', () => {
                const result = { success: res.statusCode === 200, statusCode: res.statusCode };
                if (res.statusCode === 200) {
                    console.log(`✅ ${model}: SUCCESS`);
                } else {
                    console.log(`❌ ${model}: ${res.statusCode}`);
                }
                resolve(result);
            });
        });
        req.on('error', (e) => {
            console.log(`❌ ${model}: Request Error ${e.message}`);
            resolve(false);
        });
        req.write(data);
        req.end();
    });
}

const results = [];
async function run() {
    if (!API_KEY) { console.error("Missing GEMINI_API_KEY"); return; }
    for (const m of models) {
        const res = await testModel(m);
        results.push({ model: m, success: res });
    }
    const fs = require('fs');
    fs.writeFileSync('test-quota-results.json', JSON.stringify(results, null, 2));
    console.log("Results written to test-quota-results.json");
}
run();
