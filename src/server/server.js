import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    // 1️⃣ إنشاء Thread جديد
    const thread = await client.beta.threads.create();

    // 2️⃣ إرسال رسالة المستخدم
    await client.beta.threads.messages.create(thread.id, {
      role: "user",
      content: message,
    });

    // 3️⃣ تشغيل Assistant باستخدام الـ Assistant ID
    const run = await client.beta.threads.runs.create(thread.id, {
      assistant_id: process.env.ASSISTANT_ID,
    });

    // 4️⃣ ننتظر الرد النهائي (Polling)
    let runStatus;
    do {
      runStatus = await client.beta.threads.runs.retrieve(thread.id, run.id);
      console.log("⌛ Waiting for completion...");
      await new Promise((r) => setTimeout(r, 1500));
    } while (runStatus.status !== "completed");

    // 5️⃣ جلب آخر رسالة من المساعد
    const messages = await client.beta.threads.messages.list(thread.id);
    const last = messages.data
      .filter((m) => m.role === "assistant")[0]
      ?.content?.[0]?.text?.value;

    res.json({ reply: last || "No response from assistant." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () =>
  console.log("✅ Server running on http://localhost:5000")
);
