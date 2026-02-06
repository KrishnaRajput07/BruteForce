const https = require('https');
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-2.5-flash";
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
                console.log(`✅ Success for ${MODEL}!`);
                console.log(responseData);
            } else {
                console.log(`❌ Failure for ${MODEL} (Status: ${res.statusCode}):`);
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
