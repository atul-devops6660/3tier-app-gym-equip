export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '40px 0',
        marginTop: 60,
      }}
    >
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 8 }}>
          Fit<span style={{ color: 'var(--accent)' }}>Gear</span>
        </div>
        <p className="text-muted" style={{ fontSize: 14 }}>
          Premium gym equipment for home & commercial use.
        </p>
        <p className="text-muted" style={{ fontSize: 13, marginTop: 16 }}>
          © {new Date().getFullYear()} FitGear. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
