const express = require("express");
const fetch = require("node-fetch");
const app = express();
app.use(express.json());

const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK;
const SECRET_TOKEN = process.env.SECRET_TOKEN;

app.post("/report", async (req, res) => {
    const token = req.headers["x-secret-token"];
    if (token !== SECRET_TOKEN) {
        return res.status(403).json({ error: "Forbidden" });
    }
    try {
        const response = await fetch(DISCORD_WEBHOOK, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(req.body)
        });
        res.status(response.status).send("OK");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(process.env.PORT || 3000, () => console.log("Proxy running"));
