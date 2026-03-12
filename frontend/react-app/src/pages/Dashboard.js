import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [sales, setSales] = useState([]);
  const [result, setResult] = useState("");

  const [jumlahPenjualan, setJumlah] = useState("");
  const [harga, setHarga] = useState("");
  const [diskon, setDiskon] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8000/sales").then((res) => setSales(res.data));
  }, []);

  const handlePredict = async () => {
    const res = await axios.post("http://localhost:8000/predict", {
      jumlah_penjualan: parseInt(jumlahPenjualan),
      harga: parseFloat(harga),
      diskon: parseFloat(diskon),
    });

    setResult(res.data.prediction);
  };

  return (
    <div>
      <h2>Predict Product</h2>

      <input
        placeholder="jumlah penjualan"
        onChange={(e) => setJumlah(e.target.value)}
      />

      <br />

      <input placeholder="harga" onChange={(e) => setHarga(e.target.value)} />

      <br />

      <input placeholder="diskon" onChange={(e) => setDiskon(e.target.value)} />

      <br />

      <button onClick={handlePredict}>Predict</button>

      <h3>Result: {result}</h3>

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
