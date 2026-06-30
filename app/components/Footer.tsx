"use client";
import Link from "next/link";

const FOOTER_COLS = [
  { label: "PRODUIT", links: ["Fonctionnalités", "Sécurité", "Tarifs"], hrefs: ["/fonctionnement", "/securite", "/tarifs"] },
  { label: "SOCIÉTÉ", links: ["À propos", "Carrières", "Blog"], hrefs: ["#", "#", "#"] },
  { label: "LÉGAL", links: ["Confidentialité", "Conditions", "Contact"], hrefs: ["#", "#", "#"] },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)" }}>
      <div className="footer-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 40px 40px", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 32 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid var(--border-strong)", background: "var(--logo-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent-ink)", fontSize: 18 }}>S</span>
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: "var(--text)" }}>Sentinel</span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--text-muted)", maxWidth: 280, marginBottom: 16 }}>
            La garde de votre héritage numérique simplifiée. Sécurisé par la preuve de travail.
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-faint)" }}>
            © 2026 Sentinel Custody · AES-256-GCM
          </p>
        </div>
        {FOOTER_COLS.map(({ label, links, hrefs }) => (
          <div key={label}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 16 }}>{label}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {links.map((link, i) => (
                <Link key={link} href={hrefs[i]} className="footer-link">{link}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
