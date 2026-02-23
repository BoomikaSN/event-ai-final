import { useState } from "react";
import axios from "axios";
import { mockReportData } from "../mockData";

function UploadForm({ setResult, setLoading, setError }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0);
  const [language, setLanguage] = useState("English");

  const languages = [
    { code: "English", label: "English" },
    { code: "Hindi", label: "Hindi (हिंदी)" },
    { code: "Spanish", label: "Spanish (Español)" },
    { code: "French", label: "French (Français)" },
    { code: "German", label: "German (Deutsch)" },
    { code: "Tamil", label: "Tamil (தமிழ்)" },
    { code: "Telugu", label: "Telugu (తెలుగు)" },
    { code: "Kannada", label: "Kannada (ಕನ್ನಡ)" },
    { code: "Malayalam", label: "Malayalam (മലയാളം)" },
    { code: "Bengali", label: "Bengali (বাংলা)" },
    { code: "Marathi", label: "Marathi (मराठी)" },
    { code: "Gujarati", label: "Gujarati (ગુજરાતી)" },
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(null); // Reset preview

      // Create preview for images
      if (selectedFile.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(selectedFile);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setProgress(0);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("language", language);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? 90 : prev + 10));
    }, 200);

    try {
      // Attempt to hit the real backend
      // NOTE: Using a short timeout to fail fast and fallback to mock data for demo purposes
      const response = await axios.post("http://localhost:8000/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000,
      });

      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        setResult(typeof response.data === "string" ? JSON.parse(response.data) : response.data);
        setLoading(false);
      }, 500);

    } catch (err) {
      console.error("Analysis Error:", err);
      const errorMessage = err.response?.data?.error || err.message || "Failed to connect to AI server";

      setError(`Error: ${errorMessage}. Switching to demo mode...`);

      // Fallback to Mock Data
      setTimeout(() => {
        clearInterval(interval);
        setProgress(100);
        setResult(mockReportData);
        setLoading(false);
      }, 4000); // Longer delay to read error
    }
  };

  return (
    <div className="upload-wrapper">
      {!file ? (
        <div className="upload-initial">
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.5rem' }}>Upload Your Report</h2>
          <p style={{ color: 'var(--secondary-500)', fontSize: '1.1rem', marginBottom: '2rem' }}>We support PDF, JPG, PNG & TXT files</p>

          <form onSubmit={handleSubmit}>
            <input
              type="file"
              id="file-upload"
              className="file-input"
              accept=".pdf,.txt,.jpg,.jpeg,.png"
              onChange={handleFileChange}
            />

            <label htmlFor="file-upload" className="drag-drop-area" style={{ display: 'block' }}>
              <div className="upload-icon-large">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
              </div>
              <span style={{ fontWeight: 600, fontSize: '1.1rem', display: 'block', marginBottom: '0.5rem' }}>Click to upload or drag and drop</span>
              <span style={{ color: 'var(--secondary-500)', fontSize: '0.9rem' }}>Maximum file size 10MB</span>
            </label>
          </form>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="upload-success-state">
          <div style={{ background: 'var(--primary-50)', padding: '2rem', borderRadius: 'var(--radius-lg)', marginBottom: '2rem' }}>
            <div style={{ width: 60, height: 60, background: 'var(--primary-100)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', color: 'var(--primary-700)' }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3 style={{ margin: '0 0 0.5rem', fontFamily: 'var(--font-display)' }}>File Uploaded Successfully</h3>
            <p style={{ margin: 0, color: 'var(--primary-700)', fontWeight: 500 }}>{file.name}</p>
          </div>

          <input
            type="file"
            id="file-upload-replace"
            className="file-input"
            accept=".pdf,.txt,.jpg,.jpeg,.png"
            onChange={handleFileChange}
          />


          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>
              Select Language / भाषा चुनें
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
              style={{ width: '100%', padding: '0.8rem', cursor: 'pointer', appearance: 'auto', background: 'white' }}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div className="action-buttons" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <label htmlFor="file-upload-replace" style={{ cursor: 'pointer', color: 'var(--secondary-500)', fontWeight: 600, padding: '1rem' }}>
              Replace File
            </label>

            <button
              type="submit"
              className="btn-upload-primary"
              disabled={!file}
              style={{ width: 'auto', padding: '1rem 3rem' }}
            >
              Analyze in {language}
            </button>
          </div>

          {preview && <img src={preview} alt="Preview" className="image-preview" style={{ marginTop: '2rem', maxHeight: 150, borderRadius: 12, border: '1px solid var(--secondary-200)' }} />}
        </form>
      )}

      {progress > 0 && progress < 100 && (
        <div style={{ marginTop: '2rem', background: 'var(--secondary-100)', height: 8, borderRadius: 10, overflow: 'hidden' }}>
          <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary-500)', transition: 'width 0.3s ease' }}></div>
        </div>
      )}
    </div>
  );
}

export default UploadForm;
