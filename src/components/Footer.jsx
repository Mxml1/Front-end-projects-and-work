export default function Footer() {
  return (
    <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
      <div className="container">
        <p style={{ color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} John Doe. Built with <span className="glow-magenta">Next.js</span> and <span className="glow-cyan">Cyberpunk Vibes</span>.
        </p>
      </div>
    </footer>
  );
}
