const express = require("express");
const fetch = require("node-fetch");
const app = express();
app.use(express.json());

const SECRET_TOKEN = process.env.SECRET_TOKEN;
const WEBHOOKS = {
    report:    process.env.DISCORD_WEBHOOK,
    blacklist: process.env.DISCORD_WEBHOOK_BLACKLIST,
    antialt:   process.env.DISCORD_WEBHOOK_ANTIALT,
};

async function handleWebhook(route, req, res) {
    const token = req.headers["x-secret-token"];
    if (token !== SECRET_TOKEN) return res.status(403).json({ error: "Forbidden" });

    const webhookURL = WEBHOOKS[route];
    if (!webhookURL) return res.status(404).json({ error: "Unknown route" });

    try {
        const response = await fetch(webhookURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });
        res.status(response.status).send("OK");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

app.post("/report",    (req, res) => handleWebhook("report",    req, res));
app.post("/blacklist", (req, res) => handleWebhook("blacklist", req, res));
app.post("/antialt",   (req, res) => handleWebhook("antialt",   req, res));

app.listen(process.env.PORT || 3000, () => console.log("Proxy running"));
