"use client";

import { useState } from "react";
import "./globals.css";

interface Assessment {
  level: string;
  score: number;
  recommendation: string;
}

interface TriageResponse {
  user_input: string;
  extracted_symptoms: string[];
  assessment: Assessment;
  disclaimer: string;
}

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TriageResponse | null>(null);

  const handleTriage = async () => {
    if (!inputText) return;
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8001/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error calling triage API:", error);
      alert("Failed to connect to the medical AI. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level.toUpperCase()) {
      case "EMERGENCY": return "var(--emergency-red)";
      case "HIGH": return "var(--high-orange)";
      case "MEDIUM": return "var(--med-yellow)";
      case "LOW": return "var(--low-green)";
      default: return "white";
    }
  };

  return (
    <div className="container fade-in">
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "3.5rem", marginBottom: "0.5rem" }} className="gradient-text">MediTriage AI</h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem" }}>
          Next-generation Health Assessment & Triage System for ASEAN Resilience.
        </p>
      </header>

      <main>
        <div className="glass" style={{ padding: "2.5rem", marginBottom: "2rem" }}>
          <h2 style={{ marginBottom: "1.5rem", color: "var(--accent-blue)" }}>Describe your symptoms</h2>
          <textarea
            className="glass"
            style={{
              width: "100%",
              minHeight: "150px",
              padding: "1.2rem",
              fontSize: "1.1rem",
              color: "white",
              marginBottom: "1.5rem",
              outline: "none",
              resize: "vertical",
              background: "rgba(255,255,255,0.02)"
            }}
            placeholder="E.g., I have had a high fever and a persistent cough for 3 days, accompanied by a headache..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            className="btn-primary"
            style={{ width: "100%" }}
            onClick={handleTriage}
            disabled={loading}
          >
            {loading ? "Analyzing Symptoms..." : "Run AI Assessment"}
          </button>
        </div>

        {result && (
          <div className="glass fade-in" style={{ padding: "2.5rem", borderTop: `4px solid ${getRiskColor(result.assessment.level)}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
              <div>
                <h3 style={{ textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                  Risk Assessment
                </h3>
                <h2 style={{ fontSize: "2.5rem", color: getRiskColor(result.assessment.level) }}>
                  {result.assessment.level}
                </h2>
              </div>
              <div style={{ textAlign: "right" }}>
                <h3 style={{ textTransform: "uppercase", letterSpacing: "0.1em", fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
                  Confidence Score
                </h3>
                <h2 style={{ fontSize: "2.5rem" }}>{(result.assessment.score * 100).toFixed(0)}%</h2>
              </div>
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <h4 style={{ marginBottom: "1rem" }}>Extracted Symptoms</h4>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {result.extracted_symptoms.length > 0 ? (
                  result.extracted_symptoms.map((s, i) => (
                    <span key={i} className="badge">{s.replace("_", " ")}</span>
                  ))
                ) : (
                  <span style={{ color: "var(--text-secondary)" }}>No specific symptoms detected.</span>
                )}
              </div>
            </div>

            <div style={{ background: "rgba(255,255,255,0.03)", padding: "1.5rem", borderRadius: "12px", marginBottom: "2rem" }}>
              <h4 style={{ marginBottom: "0.5rem", color: "var(--accent-blue)" }}>AI Recommendation</h4>
              <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>{result.assessment.recommendation}</p>
            </div>

            <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontStyle: "italic", borderLeft: "2px solid rgba(255,255,255,0.1)", paddingLeft: "1rem" }}>
              <strong>Disclaimer:</strong> {result.disclaimer}
            </div>
          </div>
        )}
      </main>

      <footer style={{ marginTop: "4rem", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
        <p>© 2026 MediTriage - ASEAN AI Hackathon. All rights reserved.</p>
      </footer>
    </div>
  );
}
