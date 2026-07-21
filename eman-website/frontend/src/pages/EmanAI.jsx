import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api";

export default function EmanAI() {
  const { token, user } = useAuth();
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi — I'm Eman AI. What are you working on today?" },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(e) {
    e.preventDefault();
    if (!input.trim() || sending) return;

    if (!user) {
      setMessages((m) => [
        ...m,
        { role: "user", content: input },
        { role: "assistant", content: "Sign in first so I can chat with you — it's quick." },
      ]);
      setInput("");
      return;
    }

    const nextMessages = [...messages, { role: "user", content: input }];
    setMessages(nextMessages);
    setInput("");
    setSending(true);

    try {
      const history = nextMessages
        .slice(0, -1)
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m) => ({ role: m.role, content: m.content }));

      const { reply } = await api.chat(token, { message: input, history });
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages((m) => [...m, { role: "assistant", content: err.message }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="container">
      <span className="eyebrow">Pillar 03</span>
      <h1>Eman AI</h1>
      <p className="lede">A guide for study questions and technology — ask it anything.</p>

      <div className="chat-window mt-40">
        <div className="chat-messages" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>{m.content}</div>
          ))}
          {sending && <div className="chat-bubble assistant">Thinking…</div>}
        </div>
        <form className="chat-input-row" onSubmit={send}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a topic, a concept, or how to plan your week…"
          />
          <button className="btn btn-primary" type="submit" disabled={sending}>Send</button>
        </form>
      </div>
    </div>
  );
}
