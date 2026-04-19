"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a growth analytics expert. Analyze the following funnel data and provide drop-off analysis with actionable recommendations.\n\nFunnel data: ${input}\n\nProvide:\n1. Stage-by-stage drop-off rates and volumes\n2. Biggest drop-off points with potential reasons\n3. Comparison to industry benchmarks where relevant\n4. Specific recommendations to improve conversion at each stage\n5. Hypotheses to test for improvement\n6. Priority ranked list of actions (highest impact first)\n\nBe specific and include numbers in your analysis.`,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data.result || data.content || "");
      }
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-pink-400 mb-3">
          🔍 AI Funnel Drop-Off Analysis
        </h1>
        <p className="text-gray-400 text-lg">
          Describe your funnel data and get AI-powered drop-off analysis with conversion recommendations.
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Funnel Data
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Describe your funnel...\n\nExample: E-commerce checkout funnel:\n- Page views: 100,000\n- Add to cart: 25,000 (25% conversion)\n- Begin checkout: 12,000 (48% from ATC)\n- Payment info entered: 8,000 (67%)\n- Order completed: 6,500 (81%)\n\nTotal end-to-end conversion: 6.5%`}
          className="w-full h-48 p-4 bg-gray-800/60 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none font-mono text-sm"
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading || !input.trim()}
        className="px-8 py-3 bg-pink-600 hover:bg-pink-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-colors duration-200"
      >
        {loading ? "Analyzing..." : "Analyze Funnel"}
      </button>

      {error && (
        <div className="mt-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-200 mb-4">Drop-Off Analysis</h2>
          <div className="p-6 bg-gray-800/50 border border-gray-700 rounded-xl">
            <pre className="whitespace-pre-wrap text-sm text-gray-300 font-mono leading-relaxed">
              {result}
            </pre>
          </div>
        </div>
      )}
    </main>
  );
}
