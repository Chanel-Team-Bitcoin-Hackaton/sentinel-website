"use client";
import PageLayout from "../components/PageLayout";
import Link from "next/link";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

const ACTOR_COLORS: Record<number, { color: string; bg: string; border: string }> = {
  0: { color: "var(--accent-ink)", bg: "rgba(var(--accent-rgb),0.10)", border: "rgba(var(--accent-rgb),0.25)" },
  1: { color: "var(--success)", bg: "rgba(var(--success-rgb),0.08)", border: "rgba(var(--success-rgb),0.2)" },
  2: { color: "var(--text-dim)", bg: "var(--panel)", border: "var(--border-strong)" },
};

const ALERTE_COLORS: Record<number, { color: string; border: string }> = {
  0: { color: "var(--text-dim)", border: "var(--border)" },
  1: { color: "#F59E0B", border: "rgba(245,158,11,0.3)" },
  2: { color: "#EF4444", border: "rgba(239,68,68,0.3)" },
  3: { color: "var(--success)", border: "rgba(var(--success-rgb),0.3)" },
};

export default function FonctionnementPage() {
  const { lang } = useLanguage();
  const L = translations[lang].fonctionnement;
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
            {L.heroDesc}<em style={{ color: "var(--text-soft)" }}>{L.heroDescItalic}</em>{L.heroDescEnd}
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 14px", background: "rgba(var(--bg-rgb),0.7)", border: "1px solid rgba(var(--accent-rgb),0.3)", borderRadius: 999 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--success)", display: "inline-block", animation: "sentpulse 2.4s infinite" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>{L.heroBadge}</span>
          </div>
        </div>
      </section>

      {/* HEARTBEAT MECHANISM */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.heartbeatTag}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, color: "var(--text)", marginBottom: 18 }}>{L.heartbeatH2}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 640, margin: "0 auto" }}>{L.heartbeatDesc}</p>
        </div>

        {/* Flow diagram */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, justifyContent: "center", flexWrap: "wrap" }}>
          {L.flowSteps.map(({ icon, label, sub, accent }, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "24px 20px", background: accent ? "rgba(var(--accent-rgb),0.10)" : "var(--panel)", border: `1px solid ${accent ? "rgba(var(--accent-rgb),0.4)" : "var(--border)"}`, borderRadius: 16, minWidth: 120, transition: "transform .2s" }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: 26, color: accent ? "var(--accent)" : "var(--text-dim)" }}>{icon}</span>
                <div style={{ fontWeight: 600, fontSize: 13, color: accent ? "var(--accent-ink)" : "var(--text)", textAlign: "center" }}>{label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--text-muted)", textAlign: "center", letterSpacing: "0.04em" }}>{sub}</div>
              </div>
              {i < L.flowSteps.length - 1 && (
                <div style={{ display: "flex", alignItems: "center", padding: "0 8px" }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 20, color: "var(--border-strong)" }}>arrow_forward</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Rule */}
        <div style={{ marginTop: 48, background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 16, padding: 32, maxWidth: 720, margin: "48px auto 0" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)", marginBottom: 16 }}>{L.ruleTag}</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, lineHeight: 2, color: "var(--text-soft)", background: "var(--panel-inner)", borderRadius: 10, padding: "18px 22px" }}>
            <span style={{ color: "var(--text-muted)" }}>{L.ruleSi}</span>
            <span style={{ color: "var(--accent-ink)" }}>now()</span>
            <span style={{ color: "var(--text-muted)" }}> &gt; </span>
            <span style={{ color: "var(--text)" }}>last_heartbeat</span>
            <span style={{ color: "var(--text-muted)" }}> + </span>
            <span style={{ color: "var(--text)" }}>delay_days</span>
            <br />
            <span style={{ color: "var(--text-muted)" }}>{L.ruleAlors}</span>
            <span style={{ color: "var(--success)" }}>{L.ruleTrigger}</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 16, lineHeight: 1.6 }}>{L.ruleDesc}</p>
        </div>
      </section>

      {/* LES 3 ACTEURS */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.actorsTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.actorsH2}</h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>{L.actorsDesc}</p>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {L.actors.map(({ icon, role, title, desc }, idx) => {
              const { color, bg, border } = ACTOR_COLORS[idx];
              return (
                <div key={role} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 20, padding: 36 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: bg, border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <span className="material-symbols-outlined filled" style={{ fontSize: 26, color }}>{icon}</span>
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.2em", color, marginBottom: 10 }}>{role}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 24, color: "var(--text)", marginBottom: 14 }}>{title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>{desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5 ÉTAPES */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "start" }} className="arch-grid">
          <div style={{ position: "sticky", top: 100 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.configTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              {L.configH2}<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.configH2italic}</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 32 }}>
              {L.configDesc}
            </p>
            <a href={appUrl} className="btn-primary" style={{ textDecoration: "none" }}>
              {L.configCta}
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {L.steps.map(({ n, icon, title, desc, tags }) => (
              <div key={n} className="step-card" style={{ display: "flex", gap: 20 }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 22, color: "var(--accent-ink)" }}>{icon}</span>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color: "var(--text-muted)" }}>{L.stepLabel} {n}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 20, color: "var(--text)", marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 14 }}>{desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {tags.map(tag => (
                      <span key={tag} style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.08em", color: "var(--accent-ink)", border: "1px solid rgba(var(--accent-rgb),0.3)", background: "rgba(var(--accent-rgb),0.07)", padding: "4px 10px", borderRadius: 6 }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LE 25ÈME MOT */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div className="arch-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.secretTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              {L.secretH2} <span style={{ fontStyle: "italic" }}>{L.secretH2italic}</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 28 }}>
              {L.secretDesc}<em>{L.secretDescMiddle}</em>{L.secretDescEnd}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {L.secretItems.map(({ icon, text }) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: "var(--success)", flexShrink: 0, marginTop: 1 }}>{icon}</span>
                  <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-list)" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -40, background: "radial-gradient(circle at 50% 50%,rgba(var(--accent-rgb),0.12),transparent 65%)", filter: "blur(20px)" }} />
            <div style={{ position: "relative", background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--accent-ink)", marginBottom: 4 }}>{L.bip39Tag}</div>
              {L.bip39Rows.map(({ a, arrow, b, ok }) => (
                <div key={a} style={{ display: "flex", alignItems: "center", gap: 12, background: "var(--panel-inner)", borderRadius: 10, padding: "14px 16px", border: `1px solid ${ok ? "rgba(var(--accent-rgb),0.3)" : "var(--border)"}` }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-dim)", flex: 1 }}>{a}</span>
                  <span style={{ color: "var(--text-faint)", fontSize: 16 }}>{arrow}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: ok ? "var(--accent-ink)" : "var(--text-muted)" }}>{b}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 10 }}>{L.robustessTag}</div>
                {L.robustessRows.map(({ word, status, ok }) => (
                  <div key={word} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid var(--border)" }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-soft)" }}>{word}</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: ok ? "var(--success)" : "#EF4444", letterSpacing: "0.08em" }}>
                      {ok ? "✓" : "✗"} {status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALERTES */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.alertesTag}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.alertesH2}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 520, margin: "0 auto" }}>{L.alertesDesc}</p>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, maxWidth: 900, margin: "0 auto" }}>
          {L.alertes.map(({ day, label, desc }, idx) => {
            const { color, border } = ALERTE_COLORS[idx];
            return (
              <div key={day} className="step-card" style={{ border: `1px solid ${border}`, textAlign: "center" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, color, fontWeight: 500, marginBottom: 8 }}>{day}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color, marginBottom: 14 }}>{label}</div>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)" }}>{desc}</p>
              </div>
            );
          })}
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
            <Link href="/securite" className="btn-ghost" style={{ fontSize: 15, padding: "15px 30px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 9 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield</span>
              {L.ctaSecurite}
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
