"use client";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import { translations } from "../lib/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const L = translations[lang].footer;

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
            {L.tagline}
          </p>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-faint)" }}>
            {L.copyright}
          </p>
        </div>
        {L.cols.map(({ label, links, hrefs }) => (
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
