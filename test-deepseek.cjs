const https = require('https');
const API_KEY = "19e3b976f7014d38b4de45d9b80838f7";
const URL = "https://api.deepseek.com/chat/completions";

const data = JSON.stringify({
    model: "deepseek-chat",
    messages: [{ role: "user", content: "Hi" }],
    stream: false
});

const options = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Length': data.length
    }
};

const req = https.request(URL, options, (res) => {
    let body = '';
    res.on('data', (d) => body += d);
    res.on('end', () => {
        console.log(`DEEPSEEK STATUS: ${res.statusCode}`);
        console.log(`DEEPSEEK BODY: ${body.substring(0, 300)}`);
    });
});
req.on('error', (e) => console.log(`DEEPSEEK ERROR: ${e.message}`));
req.write(data);
req.end();
