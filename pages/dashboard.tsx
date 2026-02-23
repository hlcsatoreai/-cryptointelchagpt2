import { useEffect, useState } from "react";

export default function Dashboard() {
  const [coins, setCoins] = useState<any[]>([]);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_BASE + "/api/picks")
      .then(res => res.json())
      .then(data => setCoins(data))
      .catch(() => {});
  }, []);

  return (
    <div style={{ background:"#0b0f1a", color:"white", minHeight:"100vh", padding:40 }}>
      <h2>Top Opportunità</h2>

      {coins.length === 0 && <p>Caricamento...</p>}

      {coins.map((c) => (
        <div key={c.symbol} style={{
          marginTop: 20,
          padding: 20,
          borderRadius: 10,
          background: "#111827"
        }}>
          <h3>{c.symbol}</h3>
          <p>Score: {Math.round(c.total)}</p>
          <p>Segnale: {c.signal}</p>
        </div>
      ))}
    </div>
  );
}
