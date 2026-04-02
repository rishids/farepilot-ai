import { useState } from "react";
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
  <div>
 
    {/* CHAT AREA */}
    <div className="h-[400px] overflow-y-auto mb-4 space-y-4">
 
      {messages.map((m, i) => {
 
        if (m.data) {
          return (
            <div key={i} className="bg-white/70 p-4 rounded-xl shadow">
 
              <p className="font-semibold mb-2 text-gray-800">
                {m.data.summary}
              </p>
 
              <ul className="text-sm text-gray-600 mb-3">
                {m.data.tips.map((tip, idx) => (
                  <li key={idx}>• {tip}</li>
                ))}
              </ul>
 
              {/* FLIGHTS */}
              <div className="space-y-2">
                {m.data.prices.map((p, idx) => (
                  <div
                    key={idx}
                    onClick={() => window.open(p.link, "_blank")}
                    className="flex justify-between items-center p-3 rounded-xl bg-white shadow hover:bg-purple-50 cursor-pointer transition"
                  >
                    <div>
                      <p className="font-medium">{p.airline}</p>
                      <p className="text-xs text-gray-500">{p.notes}</p>
                    </div>
 
                    <p className="text-purple-600 font-bold">
                      {p.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
 
        return (
          <div
            key={i}
            className={`p-2 rounded-lg max-w-[80%] ${
              m.role === "user"
                ? "ml-auto bg-purple-500 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {m.text}
          </div>
        );
      })}
 
      {loading && <div className="text-gray-500">Thinking...</div>}
    </div>
 
    {/* INPUT */}
    <div className="flex gap-2">
      <input
        className="flex-1 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-400 outline-none"
        placeholder="Try: Hyderabad to Bangalore"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button
        onClick={() => sendMessage()}
        className="bg-purple-600 hover:bg-purple-700 text-white px-5 rounded-xl transition"
      >
        Send
      </button>
    </div>
  </div>
);
}