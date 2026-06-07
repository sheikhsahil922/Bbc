import express from "express";
import TelegramBot from "node-telegram-bot-api";

const app = express();

// ✅ PORT FIX (Render mandatory)
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Bot is running");
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});

// ✅ Telegram BOT (NO HARDCODE TOKEN)
const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

// START MESSAGE
bot.onText(/\/start/, (msg) => {

    bot.sendMessage(msg.chat.id,
        "👋 Welcome!\nSend 10 digit number:"
    );
});

// MAIN LOGIC
bot.on("message", async (msg) => {

    const chatId = msg.chat.id;
    const text = msg.text;

    // ignore commands
    if (text.startsWith("/")) return;

    // validation
    if (!/^\d{10}$/.test(text)) {
        return bot.sendMessage(chatId, "❌ Invalid number (10 digits only)");
    }

    const url = "https://exploitsindia.site/track/live.php?term=" + text;

    try {
        const res = await fetch(url);
        const data = await res.text();

        bot.sendMessage(chatId, "✅ Result:\n\n" + data);

    } catch (err) {
        bot.sendMessage(chatId, "❌ Server error");
    }
});