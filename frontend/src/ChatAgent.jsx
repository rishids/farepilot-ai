import { useState } from "react";
import "./chat.css";

export default function ChatAgent() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "👋 Hi! I'm FarePilot AI. Tell me your route and I'll find the cheapest flight options.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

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

setMessages(prev => [
  ...prev,
  { role: "assistant", data }
]);

    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "⚠️ Server error. Please try again." },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        ✈ FarePilot <span>AI</span>
        <p>Find smarter & cheaper flights</p>
      </header>

      {/* Chat */}
      <div className="chat">
        {messages.map((m, i) => {
  if (m.role === "assistant" && m.data) {
    return (
      <div key={i} className="bubble assistant">
        <p className="summary">{m.data.summary}</p>

        <ul className="tips">
          {m.data.tips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>

        <div className="flight-cards">
  {m.data.prices.map((p, idx) => (
    <div className="flight-card" key={idx}>
      <div className="flight-header">
        <span className="airline">{p.airline}</span>
        <span className="price">{p.price}</span>
      </div>
      <div className="notes">{p.notes}</div>
    </div>
  ))}
</div>

{m.data.followUps && (
  <div className="followups">
    {m.data.followUps.map((q, i) => (
      <button key={i} onClick={() => sendMessage(q)}>
        {q}
      </button>
    ))}
  </div>
)}

      </div>
    );
  }

  return (
    <div key={i} className={`bubble ${m.role}`}>
      {m.text}
    </div>
  );
})}
        

        {loading && <div className="bubble assistant">Typing…</div>}
      </div>

      {/* Quick suggestions */}
      <div className="suggestions">
        <button onClick={() => sendMessage("Cheapest flight from Hyderabad to Bangalore")}>
          HYD → BLR
        </button>
        <button onClick={() => sendMessage("Flights under ₹3000 this weekend")}>
          Under ₹3000
        </button>
        <button onClick={() => sendMessage("Best time to book cheap flights")}>
          Booking tips
        </button>
      </div>

      {/* Input */}
      <div className="inputBox">
        <input
          placeholder="Ask about cheap flights…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={() => sendMessage()}>Send</button>
      </div>
    </div>
  );
}