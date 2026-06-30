"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeContext";

const NAV_LINKS = [
  { href: "/a-propos", label: "À propos" },
  { href: "/fonctionnement", label: "Fonctionnement" },
  { href: "/securite", label: "Sécurité" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 100, background: "var(--header-bg)", backdropFilter: "blur(16px)", borderBottom: "1px solid var(--border)" }}>
      <nav style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", border: "1px solid var(--border-strong)", background: "var(--logo-bg)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", color: "var(--accent-ink)", fontSize: 20, lineHeight: 1 }}>S</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, color: "var(--text)", letterSpacing: "0.005em" }}>Sentinel</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.24em", color: "var(--text-muted)", marginTop: 4 }}>DIGITAL&nbsp;TESTAMENT</span>
          </div>
        </Link>

        {/* Nav links */}
        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                style={{
                  color: active ? "var(--accent-ink)" : "var(--text-dim)",
                  textDecoration: "none",
                  fontSize: 14,
                  fontWeight: active ? 600 : 500,
                  transition: "color .2s",
                  borderBottom: active ? "1px solid var(--accent-ink)" : "1px solid transparent",
                  paddingBottom: 2,
                }}
              >
                {label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn-primary" style={{ fontSize: 14, padding: "10px 20px" }}>Créer mon testament</button>
          {/* <button style={{ background: "none", border: "none", color: "var(--text)", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "'Inter', sans-serif" }}>Connexion</button> */}
          <button
            onClick={toggleTheme}
            title="Basculer le thème"
            style={{ border: "none", cursor: "pointer", background: "transparent", color: "var(--text-dim)", width: 36, height: 36, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", transition: "color .2s" }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{theme === "dark" ? "light_mode" : "dark_mode"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
