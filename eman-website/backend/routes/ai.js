const express = require("express");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const SYSTEM_PROMPT = `You are Eman AI, a warm, encouraging study and technology guide built into Eman's
personal website. Eman is an education student. Help her think through study questions,
explain technology and computer science concepts clearly, and suggest ways to organize her notes.
Keep answers concise and practical.`;

router.post("/chat", requireAuth, async (req, res) => {
  const { message, history } = req.body || {};
  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Type a message first." });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.json({
      reply:
        "Eman AI isn't fully connected yet — add an ANTHROPIC_API_KEY in backend/.env to turn on real answers. " +
        "For now: this is where I'll help you work through study questions and tech concepts.",
      placeholder: true,
    });
  }

  try {
    const messages = [...(Array.isArray(history) ? history : []), { role: "user", content: message }];

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Anthropic API error:", errText);
      return res.status(502).json({ error: "Eman AI couldn't reach the model right now." });
    }

    const data = await response.json();
    const reply = (data.content || [])
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("\n");

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong talking to Eman AI." });
  }
});

module.exports = router;
