"use client";
import PageLayout from "../components/PageLayout";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function AProposPage() {
  const { lang } = useLanguage();
  const L = translations[lang].apropos;

  return (
    <PageLayout>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.tag}</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            {L.h1}<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.h1italic}</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)" }}>
            {L.desc}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 80 }}>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 40 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--accent-ink)", marginBottom: 20 }}>public</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{L.visionTitle}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              {L.visionDesc}
            </p>
          </div>

          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 40 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--success)", marginBottom: 20 }}>verified</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{L.philoTitle}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              {L.philoDesc}
            </p>
          </div>
        </div>

        <div style={{ textAlign: "center", borderTop: "1px solid var(--border)", paddingTop: 80 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "var(--text)", marginBottom: 16 }}>{L.teamTitle}</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto 32px" }}>
            {L.teamDesc}
          </p>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
            {L.teamFooter}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
