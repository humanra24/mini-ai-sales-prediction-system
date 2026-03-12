import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [sales, setSales] = useState([]);
  const [result, setResult] = useState("");

  const [jumlahPenjualan, setJumlahPenjualan] = useState("");
  const [harga, setHarga] = useState("");
  const [diskon, setDiskon] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [loadingSales, setLoadingSales] = useState(true);

  useEffect(() => {
    const fetchSales = async () => {
      setLoadingSales(true);
      try {
        const res = await axios.get("http://localhost:8000/sales");
        setSales(res.data);
        setError(null);
      } catch (err) {
        if (err.response) {
          // Server error (404, 500)
          setError(`Server error: ${err.response.data.detail}`);
        } else if (err.request) {
          // Network error
          setError("Network error: Tidak dapat terhubung ke server");
        } else {
          setError(`Error: ${err.message}`);
        }
        setSales([]); // kosongkan data jika error
      } finally {
        setLoadingSales(false);
      }
    };

    fetchSales();
  }, []);

  const handlePredict = async () => {
    // Reset error
    setError(null);

    // Validasi input
    if (jumlahPenjualan === "" || harga === "" || diskon === "") {
      setError("Semua field harus diisi!");
      return;
    }

    if (isNaN(jumlahPenjualan) || isNaN(harga) || isNaN(diskon)) {
      setError("Semua field harus berupa angka!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8000/predict", {
        jumlah_penjualan: Number(jumlahPenjualan),
        harga: Number(harga),
        diskon: Number(diskon),
      });
      setPrediction(response.data.prediction);
    } catch (err) {
      if (err.response) {
        // Error dari server
        setError(`Server error: ${err.response.data.detail}`);
      } else {
        setError("Terjadi kesalahan pada request");
      }
    }
  };

  return (
    <div>
      <div>
        <h2>Form Prediksi Penjualan</h2>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="jumlahPenjualan">Jumlah Penjualan:</label>
          <br />
          <input
            id="jumlahPenjualan"
            type="text"
            placeholder="Masukkan jumlah penjualan"
            value={jumlahPenjualan}
            onChange={(e) => setJumlahPenjualan(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="harga">Harga:</label>
          <br />
          <input
            id="harga"
            type="text"
            placeholder="Masukkan harga"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label htmlFor="diskon">Diskon:</label>
          <br />
          <input
            id="diskon"
            type="text"
            placeholder="Masukkan diskon"
            value={diskon}
            onChange={(e) => setDiskon(e.target.value)}
          />
        </div>

        <button onClick={handlePredict}>Prediksi</button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        {prediction && (
          <p style={{ marginTop: "10px", fontWeight: "bold" }}>
            Prediksi: {prediction}
          </p>
        )}
      </div>

      <h2>Sales Data</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Product</th>
            <th>Jumlah</th>
            <th>Harga</th>
            <th>Diskon</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {sales.map((s, i) => (
            <tr key={i}>
              <td>{s.product_name}</td>
              <td>{s.jumlah_penjualan}</td>
              <td>{s.harga}</td>
              <td>{s.diskon}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
