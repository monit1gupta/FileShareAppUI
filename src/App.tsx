// import { useState } from "react";

import { useState } from "react";

const App = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [password, setPassword] = useState<string>("");
  const [uploading, setUploading] = useState<boolean>(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedFile(event.target.files?.[0] || null);
  };

  const handleUpload = () => {
    if (!password && !selectedFile) return;

    setUploading(true);

    setTimeout(() => {
      alert(`Uploaded file: ${selectedFile?.name}`);
      setUploading(false);
    }, 2000);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#333", textAlign: "center" }}>File Sharing App</h1>
      <p style={{ textAlign: "center", color: "#666" }}>
        Upload and share files securely
      </p>
      <input type="file" onChange={handleFileChange} disabled={uploading} />
      <input
        type="password"
        placeholder="Encryption Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={uploading}
        style={{
          display: "block",
          marginTop: "10px",
          padding: "8px",
          width: "100%",
        }}
      />
      <button
        onClick={handleUpload}
        disabled={(!password && !selectedFile) || uploading}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer",
          opacity: !selectedFile || !password ? 0.5 : 1,
        }}
      >
        {uploading ? "Uploading File" : "Upload File"}
      </button>
    </div>
  );
};

export default App;
