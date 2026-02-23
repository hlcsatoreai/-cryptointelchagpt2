import Link from "next/link";

export default function Home() {
  return (
    <div style={{
      background: "#0b0f1a",
      color: "white",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column"
    }}>
      <h1>🚀 Crypto Intelligence PRO</h1>
      <p>Analisi avanzata crypto in tempo reale</p>
      <Link href="/dashboard">
        <button style={{
          marginTop: 20,
          padding: "10px 20px",
          background: "#16a34a",
          border: "none",
          color: "white",
          borderRadius: 8
        }}>
          Vai alla Dashboard
        </button>
      </Link>
    </div>
  );
}
