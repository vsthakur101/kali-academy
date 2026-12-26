import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
      <h1 style={{ fontSize: "3rem", marginBottom: 12 }}>404</h1>
      <p style={{ color: "var(--text-dim)", marginBottom: 24 }}>That page isn&apos;t here.</p>
      <Link href="/" className="btn btn-primary">Back to dashboard</Link>
    </div>
  );
}
