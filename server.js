
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("TryAI Backend is running!");
});

app.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                error: "Mesaj göndərilməyib."
            });
        }

        const response = await fetch(
            "https://router.huggingface.co/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.HF_TOKEN}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "deepseek-ai/DeepSeek-V4.1-Flash:cheapest",
                    messages: [
                        {
                            role: "system",
                            content: "Sən TryAI adlı köməkçisən. İstifadəçi ilə Azərbaycan dilində danış. Aydın və faydalı cavablar ver."
                        },
                        {
                            role: "user",
                            content: message.slice(0, 3000)
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: data.error || "AI bağlantısında problem yarandı."
            });
        }

        res.json({
            reply: data.choices[0].message.content
        });

    } catch (error) {
        res.status(500).json({
            error: "Serverdə xəta baş verdi."
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("TryAI server is running");
});

