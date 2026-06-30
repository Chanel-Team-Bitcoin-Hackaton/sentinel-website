"use client";
import PageLayout from "./components/PageLayout";
import { useLanguage } from "./components/LanguageContext";
import { translations } from "./lib/translations";

export default function LandingPage() {
  const { lang } = useLanguage();
  const L = translations[lang].home;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--border)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/assets/hero-vault.png')", backgroundSize: "cover", backgroundPosition: "78% center" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,rgba(var(--bg-rgb),1) 0%,rgba(var(--bg-rgb),1) 34%,rgba(var(--bg-rgb),0.86) 50%,rgba(var(--bg-rgb),0.25) 74%,rgba(var(--bg-rgb),0.55) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(var(--bg-rgb),0.5) 0%,transparent 22%,transparent 70%,rgba(var(--bg-rgb),1) 100%)" }} />
        <div className="hero-content" style={{ position: "relative", maxWidth: 1200, margin: "0 auto", padding: "120px 40px 110px" }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 14px", background: "rgba(var(--bg-rgb),0.7)", border: "1px solid rgba(var(--accent-rgb),0.3)", borderRadius: 999, marginBottom: 34 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--success)", display: "inline-block", animation: "sentpulse 2.4s infinite" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>{L.badge}</span>
            </div>
            <h1 className="hero-h1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 64, lineHeight: 1.04, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 26 }}>
              {L.h1}<br />
              <span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.h1italic}</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.62, letterSpacing: "-0.006em", color: "var(--text-dim)", maxWidth: 520, marginBottom: 38 }}>
              {L.desc}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 54 }}>
              <a href={appUrl} className="btn-primary" style={{ textDecoration: "none" }}>
                {L.ctaPrimary}
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
              </a>
              <button className="btn-ghost">
                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>play_circle</span>
                {L.ctaGhost}
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 34, paddingTop: 30, borderTop: "1px solid var(--hairline)", maxWidth: 520 }}>
              {[
                { val: L.stat1val, label: L.stat1label },
                { val: L.stat2val, label: L.stat2label },
                { val: L.stat3val, label: L.stat3label },
              ].map((stat, i) => (
                <div key={stat.label} style={{ display: "contents" }}>
                  {i > 0 && <div style={{ width: 1, height: 40, background: "var(--hairline)" }} />}
                  <div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 27, color: "var(--text)", lineHeight: 1 }}>{stat.val}</div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.06em", color: "var(--text-muted)", marginTop: 8 }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section id="fonctionnement" style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 40px" }}>
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 64px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.stepsTag}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 18 }}>{L.stepsH2}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)" }}>{L.stepsDesc}</p>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          {/* Step 1 */}
          <div className="step-card">
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--accent-ink)" }}>1</div>
              <div style={{ height: 1, flex: 1, background: "var(--border)" }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>{L.step1Title}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>{L.step1Desc}</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
              {L.step1Items.map(item => (
                <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "var(--text-list)" }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 17, color: "var(--success)" }}>check_circle</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Step 2 */}
          <div className="step-card">
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--accent-ink)" }}>2</div>
              <div style={{ height: 1, flex: 1, background: "var(--border)" }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>{L.step2Title}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>{L.step2Desc}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
              {[{ days: "30", active: false }, { days: "60", active: true }, { days: "90", active: false }].map(({ days, active }) => (
                <div key={days} style={{ padding: "14px 0", textAlign: "center", border: `1px solid ${active ? "rgba(var(--accent-rgb),0.5)" : "var(--border-strong)"}`, background: active ? "rgba(var(--accent-rgb),0.08)" : "transparent", borderRadius: 10 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: active ? "var(--accent-ink)" : "var(--text)" }}>{days}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.1em", color: active ? "var(--accent-ink)" : "var(--text-muted)", marginTop: 4 }}>{L.step2Days}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="step-card">
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--accent-ink)" }}>3</div>
              <div style={{ height: 1, flex: 1, background: "var(--border)" }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>{L.step3Title}</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>{L.step3Desc}</p>
            <div style={{ background: "var(--panel-inner)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(var(--accent-rgb),0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: "var(--accent)" }}>bolt</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ height: 6, width: "100%", background: "var(--border)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "72%", background: "linear-gradient(90deg,var(--accent),var(--accent-soft))", borderRadius: 99 }} />
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.06em", color: "var(--text-muted)", marginTop: 8 }}>{L.step3Next}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZERO KNOWLEDGE */}
      <section id="securite" style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div className="arch-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.zkTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 20 }}>
              {L.zkH2Line1} <span style={{ fontStyle: "italic" }}>{L.zkH2Italic}</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 38 }}>
              {L.zkDesc}
            </p>
            <div className="arch-features" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {L.zkFeatures.map(({ icon, title, desc }) => (
                <div key={title} className="arch-card">
                  <span className="material-symbols-outlined" style={{ fontSize: 22, color: "var(--accent)", flexShrink: 0 }}>{icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text)", marginBottom: 5 }}>{title}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.5, color: "var(--text-muted)" }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -40, background: "radial-gradient(circle at 50% 50%,rgba(var(--accent-rgb),0.16),transparent 65%)", filter: "blur(20px)" }} />
            <div style={{ position: "relative", background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 20, padding: 30 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 16, borderBottom: "1px solid var(--border)", marginBottom: 20 }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.12em", color: "var(--accent-ink)" }}>PROTOCOL_V2.0</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--success)", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />{L.zkEncrypted}
                </span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.9, color: "var(--text-faint)", wordBreak: "break-all" }}>
                f3b2 a8e1 99c0 d7b6 f1a2 3e4d 0b9c 8f7e 6d5a 4c3b 2a19 0e9f 8d7c 6b5a 4321 f1a2 3e4d 0b9c 8f7e 6d5a
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
                <div style={{ flex: 1, height: 4, background: "var(--border)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,var(--accent),var(--accent-soft))", animation: "glowfade 3s ease-in-out infinite" }} />
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-dim)" }}>{L.zkSecure}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 40px", display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "start" }} className="testimonials-grid">
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.testimonialsTag}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 37, lineHeight: 1.15, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 18 }}>
            {L.testimonialsH2Line1}<br />
            {L.testimonialsH2Line2}
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 28 }}>{L.testimonialsDesc}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex" }}>
              {["J","M","A"].map((l, i) => (
                <div key={l} style={{ width: 38, height: 38, borderRadius: "50%", border: "2px solid var(--bg)", background: i===1?"rgba(var(--accent-rgb),0.25)":"var(--avatar-bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: i===1?"var(--accent-ink)":"var(--text-body)", marginLeft: i>0?-12:0 }}>{l}</div>
              ))}
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-muted)" }}>{L.testimonialsCounter}</span>
          </div>
        </div>
        <div className="testimonials-cards" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {L.testimonialsCards.map(({ quote, name, role }) => (
            <div key={name} className="testimonial-card">
              <div style={{ display: "flex", gap: 3, color: "var(--accent)", marginBottom: 18 }}>
                {[...Array(5)].map((_,i) => <span key={i} className="material-symbols-outlined filled" style={{ fontSize: 17 }}>star</span>)}
              </div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 18, lineHeight: 1.55, color: "var(--text-soft)", marginBottom: 22 }}>{quote}</p>
              <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text)" }}>{name}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="tarifs" style={{ borderTop: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 39, lineHeight: 1.15, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 16 }}>
            {L.ctaH2}<br />
            <span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.ctaH2italic}</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>{L.ctaDesc}</p>
          <a href={appUrl} className="btn-primary" style={{ textDecoration: "none", fontSize: 15, padding: "15px 30px" }}>
            {L.ctaBtn}
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
