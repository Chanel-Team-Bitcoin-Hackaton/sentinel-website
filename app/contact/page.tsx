"use client";
import PageLayout from "../components/PageLayout";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function ContactPage() {
  const { lang } = useLanguage();
  const L = translations[lang].contact;

  return (
    <PageLayout>
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.tag}</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            {L.h1}
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>
            {L.desc}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 64 }}>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, textAlign: "center" }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--text-dim)", marginBottom: 16 }}>email</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--text)", marginBottom: 8 }}>{L.emailTitle}</h3>
            <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>{L.emailDesc}</p>
            <a href="mailto:support@sentinel-legacy.com" style={{ fontSize: 15, color: "var(--accent-ink)", textDecoration: "none", fontWeight: 500 }}>support@sentinel-legacy.com</a>
          </div>

          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, textAlign: "center" }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--text-dim)", marginBottom: 16 }}>forum</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--text)", marginBottom: 8 }}>{L.nostrTitle}</h3>
            <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>{L.nostrDesc}</p>
            <a href="#" style={{ fontSize: 15, color: "var(--accent-ink)", textDecoration: "none", fontWeight: 500 }}>npub1sentinel...</a>
          </div>
        </div>

        <div style={{ background: "var(--bg-soft)", border: "1px solid var(--border-strong)", borderRadius: 16, padding: 40 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 24 }}>{L.formTitle}</h3>
          <form style={{ display: "flex", flexDirection: "column", gap: 20 }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>{L.labelName}</label>
                <input type="text" style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15 }} placeholder="Satoshi N." />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>{L.labelEmail}</label>
                <input type="email" style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15 }} placeholder="satoshi@gmx.com" />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>{L.labelMessage}</label>
              <textarea rows={5} style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15, resize: "vertical" }} placeholder={L.placeholderMessage}></textarea>
            </div>
            <button className="btn-primary" style={{ alignSelf: "flex-start", padding: "12px 24px" }}>
              {L.submitBtn}
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
