import ChatAgent from "./ChatAgent";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <div className="bg-orb orb-left" />
      <div className="bg-orb orb-right" />

      <main className="app-content">
        <section className="hero-grid">
          <div className="hero-copy">
            <p className="hero-badge">Smart travel assistant</p>
            <h1 className="hero-title">FarePilot AI</h1>
            <p className="hero-subtitle">Find Cheap Flights ✈️</p>
            <p className="hero-description">
              Compare routes, discover price-saving tips, and get booking-ready
              recommendations in one modern workspace.
            </p>
            <button
              className="hero-cta"
              onClick={() =>
                document
                  .getElementById("chat-section")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
            >
              Start searching
            </button>
          </div>

          <div className="hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80"
              alt="Stylish airplane flying through clouds"
              className="hero-image"
            />
          </div>
        </section>

        <section id="chat-section" className="chat-section glass-card">
          <ChatAgent />
        </section>
      </main>
    </div>
  );
}

export default App;
 