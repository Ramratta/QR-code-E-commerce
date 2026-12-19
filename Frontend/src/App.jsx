import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQRCode = async () => {
      try {
        const response = await axios.get(
          "https://qr-code-e-commerce-oag3.onrender.com/api/qr/generate",
        );

        setQrCode(response.data.qrCode);
      } catch (error) {
        setError("Unable to load QR Code. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchQRCode();
  }, []);

  return (
    <div className="app-container">
      <div className="qr-card">
        <h1>Permanent QR Code Generator</h1>

        <p className="subtitle">Scan this QR code to visit our website.</p>

        <div className="qr-display">
          {loading && <p>Loading QR Code...</p>}

          {error && <p>{error}</p>}

          {qrCode && <img src={qrCode} alt="Permanent Website QR Code" />}
        </div>
      </div>
    </div>
  );
}

export default App;
