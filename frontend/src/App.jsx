import axios from "axios";
import { useState } from "react";

function App() {
  const [transcript, setTranscript] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const sampleTranscript = `Meena built a dispatch risk tracker that helped us avoid shipment delays. She also identified high rejection rates on Line 3 and tracked quality issues in Excel.`;

  const runAnalysis = async () => {
    try {
      if (!transcript.trim()) {
        alert("Please enter a transcript");
        return;
      }

      setLoading(true);

      const res = await axios.post("http://localhost:5000/analyze", {
        transcript,
      });

      const parsed = JSON.parse(res.data.result);

      setAnalysis(parsed);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Check backend or Ollama.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <h1>Trinethra Supervisor Feedback Analyzer</h1>

      <p style={{ color: "#555", marginBottom: "20px" }}>
        AI-assisted analysis tool for DT psychology interns
      </p>

      <button
        onClick={() => setTranscript(sampleTranscript)}
        style={{
          marginBottom: "20px",
          padding: "10px 16px",
          cursor: "pointer",
        }}
      >
        Load Sample Transcript
      </button>

      <textarea
        placeholder="Paste supervisor transcript here..."
        rows={12}
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={runAnalysis}
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        {loading ? "Analyzing..." : "Run Analysis"}
      </button>

      {analysis && (
        <div style={{ marginTop: "40px" }}>
          {/* SCORE SECTION */}

          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Suggested Score</h2>

            <p>
              <strong>Score:</strong> {analysis.score?.value}
            </p>

            <p>
              <strong>Label:</strong> {analysis.score?.label}
            </p>

            <div style={{ marginTop: "20px" }}>
              <strong>Justification:</strong>

              <textarea
                value={analysis.score?.justification || ""}
                onChange={(e) =>
                  setAnalysis({
                    ...analysis,
                    score: {
                      ...analysis.score,
                      justification: e.target.value,
                    },
                  })
                }
                rows={4}
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "10px",
                }}
              />
            </div>
          </div>

          {/* EVIDENCE SECTION */}

          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Evidence</h2>

            {analysis.evidence?.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "20px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <p>
                  <strong>Quote:</strong> {item.quote}
                </p>

                <p>
                  <strong>Signal:</strong> {item.signal}
                </p>

                <p>
                  <strong>Dimension:</strong> {item.dimension}
                </p>

                <p>
                  <strong>Interpretation:</strong>{" "}
                  {item.interpretation}
                </p>
              </div>
            ))}
          </div>

          {/* KPI SECTION */}

          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>KPI Mapping</h2>

            {analysis.kpiMapping?.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "15px",
                  paddingBottom: "10px",
                  borderBottom: "1px solid #eee",
                }}
              >
                <p>
                  <strong>KPI:</strong> {item.kpi}
                </p>

                <p>
                  <strong>Evidence:</strong> {item.evidence}
                </p>

                <p>
                  <strong>Type:</strong> {item.type}
                </p>
              </div>
            ))}
          </div>

          {/* GAPS SECTION */}

          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Gap Analysis</h2>

            {analysis.gaps
              ?.filter(
                (gap) =>
                  gap.detail &&
                  gap.detail.trim() !== ""
              )
              .map((gap, index) => (
                <div
                  key={index}
                  style={{ marginBottom: "15px" }}
                >
                  <p>
                    <strong>Dimension:</strong>{" "}
                    {gap.dimension}
                  </p>

                  <p>
                    <strong>Detail:</strong> {gap.detail}
                  </p>
                </div>
              ))}
          </div>

          {/* FOLLOW UP QUESTIONS */}

          <div
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h2>Suggested Follow-Up Questions</h2>

            {analysis.followUpQuestions?.map(
              (item, index) => (
                <div
                  key={index}
                  style={{
                    marginBottom: "20px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <p>
                    <strong>Question:</strong>{" "}
                    {item.question}
                  </p>

                  <p>
                    <strong>Target Gap:</strong>{" "}
                    {item.targetGap}
                  </p>

                  <p>
                    <strong>Looking For:</strong>{" "}
                    {item.lookingFor}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;