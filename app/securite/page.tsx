"use client";
import PageLayout from "../components/PageLayout";
import Link from "next/link";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function SecuritePage() {
  const { lang } = useLanguage();
  const L = translations[lang].securite;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 80px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.tag}</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 22, maxWidth: 720 }}>
            {L.h1}<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.h1italic}</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 620, marginBottom: 36 }}>
            {L.heroDesc1} <strong style={{ color: "var(--text-soft)" }}>{L.heroDescStrong}</strong> {L.heroDesc2}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["AES-256-GCM", "PBKDF2 100K", "HMAC-SHA256", "OP_RETURN Bitcoin", "Nostr"].map(tag => (
              <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.1em", color: "var(--accent-ink)", border: "1px solid rgba(var(--accent-rgb),0.3)", background: "rgba(var(--accent-rgb),0.07)", padding: "6px 14px", borderRadius: 8 }}>{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CE QUE SENTINEL NE VOIT JAMAIS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }} className="arch-grid">
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.zkTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              {L.zkH2}<br /><span style={{ fontStyle: "italic" }}>{L.zkH2italic}</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 32 }}>
              {L.zkDesc}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {L.zkItems.map(({ label, detail }) => (
                <div key={label} style={{ display: "flex", gap: 14, padding: 20, background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 12 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: "#EF4444", flexShrink: 0, marginTop: 1 }}>block</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, color: "var(--text)", marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 20, padding: 28 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--text-muted)", marginBottom: 16 }}>{L.serverReceivesTag}</div>
              {[
                { key: "blob_chiffré", value: "f3b2a8e199c0d7b6f1a23e4d…" },
                { key: "iv", value: "a1b2c3d4e5f6…" },
                { key: "salt", value: "9f8e7d6c5b4a…" },
              ].map(({ key, value }) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--accent-ink)" }}>{key}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-faint)" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: 20, padding: 14, background: "rgba(var(--success-rgb),0.08)", border: "1px solid rgba(var(--success-rgb),0.2)", borderRadius: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 16, color: "var(--success)" }}>check_circle</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--success)", letterSpacing: "0.1em" }}>{L.zkValidated}</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>{L.zkValidatedDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STACK CRYPTO */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.stackTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.stackH2}</h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 560, margin: "0 auto" }}>{L.stackDesc}</p>
          </div>
          <div className="arch-features" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
            {L.cryptoStack.map(({ icon, title, subtitle, desc, tag }) => (
              <div key={title} className="step-card" style={{ display: "flex", gap: 20 }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(var(--accent-rgb),0.10)", border: "1px solid rgba(var(--accent-rgb),0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="material-symbols-outlined filled" style={{ fontSize: 26, color: "var(--accent-ink)" }}>{icon}</span>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 500, color: "var(--text)" }}>{title}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.12em", color: "var(--accent-ink)", border: "1px solid rgba(var(--accent-rgb),0.3)", background: "rgba(var(--accent-rgb),0.07)", padding: "3px 8px", borderRadius: 5 }}>{tag}</span>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-muted)", marginBottom: 10 }}>{subtitle}</div>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLUX DE CHIFFREMENT */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.flowTag}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.flowH2}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>{L.flowDesc}</p>
        </div>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 0 }}>
          {L.flowSteps.map(({ n, code, label, desc }, i) => (
            <div key={n} style={{ display: "flex", gap: 0 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 24 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 18, color: "var(--accent-ink)", flexShrink: 0 }}>{n}</div>
                {i < L.flowSteps.length - 1 && <div style={{ width: 1, flex: 1, minHeight: 32, background: "var(--border)", margin: "8px 0" }} />}
              </div>
              <div style={{ paddingBottom: i < L.flowSteps.length - 1 ? 32 : 0, flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 16, color: "var(--text)", marginBottom: 8 }}>{label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--accent-ink)", background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", marginBottom: 10, overflowX: "auto", whiteSpace: "nowrap" }}>{code}</div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)" }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ANCRAGES BITCOIN + NOSTR */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.anchorsTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.anchorsH2}<br /><span style={{ fontStyle: "italic" }}>{L.anchorsH2italic}</span></h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 560, margin: "0 auto" }}>{L.anchorsDesc}</p>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {L.anchors.map(({ icon, label, title, code, desc }) => (
              <div key={label} className="step-card">
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 20, color: "var(--accent-ink)" }}>{icon}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.16em", color: "var(--accent-ink)" }}>{label}</span>
                </div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 19, color: "var(--text)", marginBottom: 14 }}>{title}</h3>
                <pre style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, lineHeight: 1.8, color: "var(--text-faint)", background: "var(--panel-inner)", border: "1px solid var(--border)", borderRadius: 8, padding: "12px 14px", marginBottom: 14, whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{code}</pre>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: "var(--text-dim)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIMITES MVP */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "start" }} className="arch-grid">
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.limitsTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              {L.limitsH2}<br /><span style={{ fontStyle: "italic", color: "var(--text-dim)" }}>{L.limitsH2italic}</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)" }}>{L.limitsDesc}</p>
          </div>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderBottom: "1px solid var(--border)" }}>
              {L.limitsHeaders.map(h => (
                <div key={h} style={{ padding: "14px 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color: "var(--text-muted)" }}>{h}</div>
              ))}
            </div>
            {L.limits.map(({ constraint, mvp, v2 }, i) => (
              <div key={constraint} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderBottom: i < L.limits.length - 1 ? "1px solid var(--border)" : "none", transition: "background .2s" }} className="table-row">
                <div style={{ padding: "16px 20px", fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{constraint}</div>
                <div style={{ padding: "16px 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-muted)" }}>{mvp}</div>
                <div style={{ padding: "16px 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--success)" }}>{v2}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 39, lineHeight: 1.15, color: "var(--text)", marginBottom: 16 }}>
            {L.ctaH2}<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.ctaH2italic}</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>{L.ctaDesc}</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <a href={appUrl} className="btn-primary" style={{ textDecoration: "none", fontSize: 15, padding: "15px 30px" }}>
              {L.ctaBtn}
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
            <Link href="/tarifs" className="btn-ghost" style={{ fontSize: 15, padding: "15px 30px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 9 }}>
              {L.ctaTarifs}
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
