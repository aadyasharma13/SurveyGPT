import { useState } from "react";
import axios from "axios";
import FallingText from './FallingText';
import Navbar from './Navbar';
import './App.css';

function App() {
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Upload at least one PDF!");
      return;
    }

    const formData = new FormData();
    files.forEach(file => formData.append("pdfs", file));

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/process-pdfs/",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(response.data.comparison);
    } catch (err) {
      console.error(err);
      alert("Error processing PDFs");
    }

    setLoading(false);
  };

  return (
    <div className="app-container">
      <Navbar />

      <div className="content">
        {/* Hero Section */}
        <div className="hero-section">
          <h2 className="hero-title">Analyze and Compare Research Papers Instantly</h2>
          <p className="hero-description">
            Upload multiple research papers and get AI-powered comparative analysis in seconds. 
            Save hours of reading and instantly identify key findings, methodologies, and differences.
          </p>
        </div>

        {/* How It Works Section */}
        <div className="how-it-works">
          <h3 className="section-title">How It Works</h3>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h4 className="step-title">Upload</h4>
              <p className="step-description">Select multiple research papers in PDF format</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h4 className="step-title">Analyze</h4>
              <p className="step-description">AI processes and extracts key insights</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h4 className="step-title">Compare</h4>
              <p className="step-description">Get comprehensive comparative analysis</p>
            </div>
          </div>
        </div>

        <div className="upload-section">
          <div className="file-input-wrapper">
            <input
              type="file"
              multiple
              accept="application/pdf"
              onChange={(e) => setFiles([...e.target.files])}
              id="file-input"
              className="file-input"
            />
            <label htmlFor="file-input" className="file-label">
              {files.length > 0 
                ? `${files.length} PDF${files.length > 1 ? 's' : ''} selected` 
                : '📄 Choose PDF files'}
            </label>
          </div>

          {files.length > 0 && (
            <div className="file-list">
              {Array.from(files).map((file, idx) => (
                <div key={idx} className="file-item">
                  {file.name}
                </div>
              ))}
            </div>
          )}

          <button 
            onClick={handleUpload} 
            className="analyze-button"
            disabled={loading}
          >
            Analyze PDFs
          </button>
        </div>

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Processing your PDFs...</p>
          </div>
        )}

        {result && (
          <div className="results-section">
            <h2>Analysis Results</h2>
            <div className="results-content">
              <pre>{result}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;