
import { useRef } from "react";
import Tooltip from "./Tooltip";
import { medicalTerms } from "../mockData";

function ResultDisplay({ data }) {
  const printRef = useRef();

  if (!data || typeof data !== "object") {
    return <p className="error-toast">Invalid response format.</p>;
  }

  const getDefinition = (text) => {
    const key = Object.keys(medicalTerms).find(term => term.toLowerCase().includes(text.toLowerCase()) || text.toLowerCase().includes(term.toLowerCase()));
    return key ? medicalTerms[key] : null;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="result-container" ref={printRef}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', margin: 0 }}>Analysis Report</h2>
        <button onClick={handlePrint} style={{ background: 'white', border: '1px solid var(--secondary-200)', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
          Print Report
        </button>
      </div>

      <div className="result-display-grid">
        <div className="summary-card-feature">
          <h2>Executive Summary</h2>
          <p>{data.summary || "No summary available."}</p>

          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <strong style={{ display: 'block', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem', marginBottom: '0.5rem', opacity: 0.8 }}>Doctor's Note</strong>
            <p style={{ fontStyle: 'italic', margin: 0 }}>{data.overall_note || "No additional notes."}</p>
          </div>
        </div>

        {Array.isArray(data.tests) && data.tests.length > 0 ? (
          data.tests.map((test, index) => {
            const statusClass = test.status === "abnormal" ? "status-abnormal" :
              test.status === "caution" ? "status-caution" : "status-normal";

            const definition = getDefinition(test.name);

            return (
              <div key={index} className="test-card-modern">
                <div className="card-header">
                  <div className="test-name">
                    {definition ? (
                      <Tooltip term={definition}>{test.name}</Tooltip>
                    ) : (
                      test.name || "Unknown Test"
                    )}
                  </div>
                  <span className={`status-indicator ${statusClass}`}>
                    {test.status || (test.severity === "high" ? "Abnormal" : "Normal")}
                  </span>
                </div>

                <div className="test-value-large">{test.value || "N/A"}</div>
                <span className="test-range-sm">Target Range: {test.range || "N/A"}</span>

                <div className="explanation-box">
                  <strong style={{ display: 'block', marginBottom: '0.25rem', color: 'var(--secondary-800)' }}>Analysis</strong>
                  {test.meaning || "Explanation not available."}
                </div>
              </div>
            );
          })
        ) : (
          <p className="error-toast" style={{ gridColumn: '1/-1' }}>No test details found within the report.</p>
        )}
      </div>
    </div>
  );
}

export default ResultDisplay;
