import React, { useState } from "react";

export default function WebSearchAgent() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const resp = await fetch("http://localhost:5000/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      if (!resp.ok) throw new Error(`Server error ${resp.status}`);
      const data = await resp.json();
      setResults(Array.isArray(data.results) ? data.results : []);
    } catch (e) {
      setError(e.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: "0 auto", fontFamily: "system-ui, Arial" }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>🔎 AI Web Search Agent</h1>

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <input
          style={{ flex: 1, padding: 12, fontSize: 16 }}
          placeholder="Ask me anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={handleSearch} style={{ padding: "12px 18px", fontSize: 16 }}>
          Search
        </button>
      </div>

      {loading && <p>Searching…</p>}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}

      {!loading && results.length > 0 && (
        <div style={{ display: "grid", gap: 12 }}>
          {results.map((r, i) => (
            <div key={i} style={{ padding: 16, border: "1px solid #ddd", borderRadius: 10 }}>
              <a href={r.link} target="_blank" rel="noreferrer" style={{ fontSize: 18, color: "#2563eb" }}>
                {r.title}
              </a>
              <p style={{ marginTop: 8, lineHeight: 1.5 }}>{r.snippet}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}