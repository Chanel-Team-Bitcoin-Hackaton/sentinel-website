"use client";
import { useTheme } from "./ThemeContext";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ color: "var(--text-body)", fontFamily: "'Inter', sans-serif", fontFeatureSettings: "'cv11','ss01'", letterSpacing: "-0.004em", WebkitFontSmoothing: "antialiased" }}>
      <Navbar />
      <main>{children}</main>
      <Footer />

      {/* Floating theme toggle */}
      {/* <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", zIndex: 300, display: "flex", alignItems: "center", background: "rgba(var(--bg-rgb),0.9)", backdropFilter: "blur(14px)", border: "1px solid var(--border-strong)", borderRadius: 999, padding: 4, boxShadow: "0 8px 30px rgba(0,0,0,0.35)" }}>
        <button
          onClick={toggleTheme}
          title="Basculer le thème"
          style={{ border: "none", cursor: "pointer", background: "transparent", color: "var(--text-dim)", width: 36, height: 36, borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", transition: "color .2s" }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>{theme === "dark" ? "light_mode" : "dark_mode"}</span>
        </button>
      </div> */}
    </div>
  );
}
