const https = require('https');
const API_KEY = "AIzaSyDfqC07gFOl6wo4GzvAZGm8zCfKk7b9ZSg";
const MODEL = "gemini-2.5-flash";
const URL = `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${API_KEY}`;

const data = JSON.stringify({ contents: [{ parts: [{ text: "Hi" }] }] });
const options = { method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': data.length } };

const req = https.request(URL, options, (res) => {
    let body = '';
    res.on('data', (d) => body += d);
    res.on('end', () => {
        console.log(`STATUS: ${res.statusCode}`);
        console.log(`BODY: ${body.substring(0, 200)}`);
    });
});
req.on('error', (e) => console.log(`ERROR: ${e.message}`));
req.write(data);
req.end();
