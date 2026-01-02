import { useState } from "react";
import { analyzeTask } from "./apiService";
// import './App.css'

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleAnalyze = async () => {
    setLoading(true);
    const data = await analyzeTask();
    setResult(data.analysis);
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Task Progress Analyzer</h1>

      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Task"}
      </button>

      <pre style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
        {result}
      </pre>
    </div>
  )
}

export default App
