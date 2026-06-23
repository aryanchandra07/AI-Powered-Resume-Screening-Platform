import { useState } from "react";
import { analyzeResume } from "./services/gemini";

function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const text = await file.text();

      setResumeText(text);

      alert("Resume Uploaded Successfully");
    } catch (error) {
      console.error(error);
      alert("Unable to read resume");
    }
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste Job Description");
      return;
    }

    if (!resumeText.trim()) {
      alert("Please upload Resume");
      return;
    }

    try {
      setLoading(true);

      const result = await analyzeResume(
        resumeText,
        jobDescription
      );

      setAnalysis(result);
    } catch (error) {
      console.error(error);

      alert(
        error.message ||
          "Failed to analyze candidate"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          AI-Powered Resume Screening Platform
        </h1>

        <div
          style={{
            backgroundColor: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h2>Job Description</h2>

          <textarea
            rows="10"
            placeholder="Paste Job Description"
            value={jobDescription}
            onChange={(e) =>
              setJobDescription(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          />

          <h2
            style={{
              marginTop: "30px",
            }}
          >
            Upload Resume
          </h2>

          <input
            type="file"
            onChange={handleFileUpload}
          />

          {resumeText && (
            <div
              style={{
                marginTop: "15px",
                backgroundColor: "#334155",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              Resume Loaded Successfully
            </div>
          )}

          <button
            onClick={handleAnalyze}
            style={{
              width: "100%",
              marginTop: "25px",
              padding: "15px",
              backgroundColor: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            {loading
              ? "Analyzing..."
              : "Analyze Candidate"}
          </button>

          {analysis && (
            <div
              style={{
                marginTop: "30px",
                backgroundColor: "#334155",
                padding: "20px",
                borderRadius: "10px",
                whiteSpace: "pre-wrap",
              }}
            >
              <h2>Analysis Report</h2>

              {analysis}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;