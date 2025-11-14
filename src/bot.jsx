// bot.jsx
import axios from "axios";

const BOT_TOKEN = "8576802099:AAGn-yV8HJg4h6YBsEksH_pf8_XNBgT3SoA"; // BotFather dan olgan token
const CHAT_ID = "6551681512"; // O'z Telegram ID (admin ID)

export const sendMessageToBot = async (message) => {
    if (!message) return;

    try {
        await axios.post(
            `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
            {
                chat_id: CHAT_ID,
                text: message,
            }
        );
        alert("Habar adminga yuborildi ✅");
    } catch (error) {
        console.error(error);
        alert("Habar yuborishda xatolik yuz berdi ❌");
    }
};
