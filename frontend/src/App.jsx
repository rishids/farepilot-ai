import ChatAgent from "./ChatAgent";
 
function App() {
  return (
    <div className="min-h-screen px-6 py-10">
 
      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">
          FarePilot <span className="text-purple-600">AI</span>
        </h1>
 
        <p className="text-lg text-gray-600 mt-3">
          Find the cheapest flights in seconds ✈️
        </p>
      </div>
 
      {/* MAIN */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
 
        {/* LEFT - AGENT */}
        <div className="glass rounded-3xl p-6">
          <ChatAgent />
        </div>
 
        {/* RIGHT - IMAGE */}
        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05"
            alt="Airplane"
            className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>
 
      </div>
    </div>
  );
}
 
export default App;
 