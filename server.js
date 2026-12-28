
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

if (!token || !chatId) {
  console.log("XATO: .env sozlamalarini tekshiring!");
  process.exit(1);
}

app.post("/api/order", async (req, res) => {
  try {
    const { name, phone, service, message } = req.body;

    if (!name || !phone || !service) {
      return res.status(400).json({
        error: "Ism, telefon va xizmatni kiriting."
      });
    }

    const text =
      `🚗 YANGI BUYURTMA\n\n` +
      `👤 Ism: ${name}\n` +
      `📞 Telefon: ${phone}\n` +
      `🔧 Xizmat: ${service}\n` +
      `📝 Izoh: ${message || "Yo'q"}`;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text
        })
      }
    );

    const result = await response.json();

    if (!result.ok) {
      console.log("Telegram xatosi:", result.description);
      return res.status(500).json({
        error: "Telegram xabarni qabul qilmadi."
      });
    }

    res.json({ success: true });

  } catch (error) {
    console.log("Xatolik:", error.message);
    res.status(500).json({
      error: "Serverda xatolik yuz berdi."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Sayt ishga tushdi: http://localhost:${PORT}`);
});
