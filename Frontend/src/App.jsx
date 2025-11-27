import { useState } from "react";
import axios from "axios";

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
    <div style={{ padding: 30 }}>
      <h1>Multi-PDF Research Comparator</h1>

      <input
        type="file"
        multiple
        accept="application/pdf"
        onChange={(e) => setFiles([...e.target.files])}
      />

      <button onClick={handleUpload} style={{ marginTop: 20 }}>
        Analyze PDFs
      </button>

      {loading && <p>Processing…</p>}

      {result && (
        <div style={{ marginTop: 30 }}>
          <h2>Comparative Analysis</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>{result}</pre>
        </div>
      )}
    </div>
  );
}

export default App;