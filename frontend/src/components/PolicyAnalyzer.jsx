import { useState } from "react";
import { Send, Loader2, AlertCircle, FileText } from "lucide-react";

/**
 * Policy Analyzer — text input and submit form.
 */
export default function PolicyAnalyzer({ onAnalyze, isLoading }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!text.trim()) {
      setError("Please enter policy text to analyze.");
      return;
    }

    if (text.trim().length < 20) {
      setError("Please enter at least 20 characters for meaningful analysis.");
      return;
    }

    try {
      await onAnalyze(text.trim());
    } catch (err) {
      setError(err.message || "Analysis failed. Please try again.");
    }
  };

  const sampleTexts = [
    "The government has introduced a new nationwide education reform mandating coding and AI literacy in all public schools starting from grade 5. This comprehensive policy overhaul will require $2 billion in funding over the next 5 years.",
    "Healthcare regulations were amended to include telemedicine coverage under all insurance plans, requiring providers to offer virtual consultations at the same rates as in-person visits.",
    "The central bank announced a new monetary policy framework targeting inflation at 2%, with emergency provisions to adjust interest rates in response to economic crises.",
  ];

  return (
    <section className="glass-card p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-accent-blue" />
        <h2 className="section-title">Policy Analyzer</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            id="policy-text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste or type policy text here for AI-powered analysis..."
            rows={6}
            className="input-field font-mono text-sm"
            disabled={isLoading}
          />
          <span className="absolute bottom-3 right-3 text-xs text-gray-500">
            {text.length} chars
          </span>
        </div>

        {/* Error message */}
        {error && (
          <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-2 animate-slide-down">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Submit button */}
          <button
            id="analyze-button"
            type="submit"
            disabled={isLoading}
            className="btn-primary flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Analyze Policy
              </>
            )}
          </button>

          {/* Sample text buttons */}
          <div className="flex flex-wrap gap-2">
            {sampleTexts.map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setText(sample)}
                className="text-xs px-3 py-1.5 rounded-lg bg-dark-600/60 text-gray-400 
                           hover:text-white hover:bg-dark-500/60 transition-all duration-200
                           border border-dark-500/30 hover:border-dark-400/50"
              >
                Sample {i + 1}
              </button>
            ))}
          </div>
        </div>
      </form>
    </section>
  );
}
