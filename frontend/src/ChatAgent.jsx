import { useEffect, useRef, useState } from "react";
import "./chat.css";

export default function ChatAgent() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm FarePilot AI. Tell me your route and I'll find the cheapest flights ✈️",
    },
  ]);
 
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);
 
  const sendMessage = async (text = input) => {
    if (!text.trim()) return;
 
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setLoading(true);
 
    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
 
      const data = await res.json();
 
      setMessages((prev) => [
        ...prev,
        { role: "assistant", data },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Server error" },
      ]);
    }
 
    setLoading(false);
  };

  return (
    <div className="chat-agent">
      <div className="chat-topbar">
        <h2>FarePilot Assistant</h2>
        <p>Tell me your route and budget. I will find the best deals.</p>
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => {
          if (m.data) {
            return (
              <div key={i} className="message-row assistant">
                <div className="message-bubble bubble-assistant data-bubble">
                  <p className="data-summary">{m.data.summary}</p>

                  <ul className="data-tips">
                    {m.data.tips?.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>

                  <div className="flight-list">
                    {m.data.prices?.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => window.open(p.link, "_blank")}
                        className="flight-item"
                      >
                        <div>
                          <p className="flight-airline">{p.airline}</p>
                          <p className="flight-notes">{p.notes}</p>
                        </div>
                        <p className="flight-price">{p.price}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          }

          const isUser = m.role === "user";

          return (
            <div key={i} className={`message-row ${isUser ? "user" : "assistant"}`}>
              <div
                className={`message-bubble ${
                  isUser ? "bubble-user" : "bubble-assistant"
                }`}
              >
                {m.text}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="message-row assistant">
            <div className="message-bubble bubble-assistant typing">
              Thinking...
            </div>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Try: Hyderabad to Bangalore this weekend"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          type="button"
          onClick={() => sendMessage()}
          className="send-button"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}