import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

import UploadForm from "./components/UploadForm";
import ResultDisplay from "./components/ResultDisplay";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import "./styles.css";

// Guard: redirect to /login if not authenticated
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null; // wait for auth restore
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function MainApp() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scrollToResults = () => {
    const element = document.getElementById("results");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleResult = (data) => {
    setResult(data);
    setTimeout(scrollToResults, 100);
  };

  return (
    <div className="app-wrapper">
      <Navbar />

      <main className="main-content">
        {!result && <Hero />}

        <div className={`upload-panel ${result ? "compact" : ""}`}>
          <UploadForm
            setResult={handleResult}
            setLoading={setLoading}
            setError={setError}
          />
        </div>

        {loading && <Loader />}

        {error && <div className="error-toast">{error}</div>}

        {result && !loading && (
          <div id="results" className="fade-in-up">
            <ResultDisplay data={result} />
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 MedExplain AI. For educational purposes only.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected: main app */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            }
          />

          {/* Catch-all → home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
