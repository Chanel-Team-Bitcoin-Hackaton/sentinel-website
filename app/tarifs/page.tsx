"use client";
import PageLayout from "../components/PageLayout";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function TarifsPage() {
  const { lang } = useLanguage();
  const L = translations[lang].tarifs;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 80px", textAlign: "center" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.tag}</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 22, maxWidth: 800, margin: "0 auto 22px" }}>
            {L.h1}<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>{L.h1italic}</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 620, margin: "0 auto 36px" }}>
            {L.desc}
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 14px", background: "rgba(var(--bg-rgb),0.7)", border: "1px solid rgba(var(--accent-rgb),0.3)", borderRadius: 999 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 16, color: "var(--accent-ink)" }}>bolt</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>{L.badge}</span>
          </div>
        </div>
      </section>

      {/* PRICING TIERS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "stretch" }}>
          {L.tiers.map((tier) => (
            <div
              key={tier.name}
              style={{
                background: tier.highlight ? "var(--panel-inner)" : "var(--panel)",
                border: tier.highlight ? "2px solid var(--accent)" : "1px solid var(--border)",
                borderRadius: 24,
                padding: 40,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transform: tier.highlight ? "scale(1.02)" : "scale(1)",
                boxShadow: tier.highlight ? "0 20px 40px rgba(0,0,0,0.1)" : "none",
                zIndex: tier.highlight ? 10 : 1,
              }}
            >
              {tier.highlight && (
                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "var(--accent)", color: "var(--btn-text)", padding: "4px 16px", borderRadius: 999, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em" }}>
                  {L.mostChosen}
                </div>
              )}
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "var(--text)", marginBottom: 16 }}>{tier.name}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 42, fontWeight: 600, color: "var(--text)", lineHeight: 1 }}>{tier.priceUSD}</span>
                <span style={{ fontSize: 16, color: "var(--text-muted)" }}>/ {tier.period}</span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent-ink)", marginBottom: 4 }}>
                {tier.priceSats}
              </div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>
                {tier.priceFCFA} {L.fcfaLabel} / {tier.period}
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: tier.highlight ? "var(--success)" : "var(--text-dim)", marginBottom: 32, flex: 1, fontWeight: tier.highlight ? 600 : 400 }}>
                {tier.note}
              </p>

              <a
                href={appUrl}
                className={tier.highlight ? "btn-primary" : "btn-ghost"}
                style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "16px 24px", textDecoration: "none", display: "flex", alignItems: "center" }}
              >
                {tier.buttonText}
              </a>
            </div>
          ))}
        </div>

        {/* INCLUDED IN ALL PLANS */}
        <div style={{ marginTop: 56, background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 20, padding: "36px 40px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.14em", color: "var(--accent-ink)", marginBottom: 20, textTransform: "uppercase" }}>
            {L.includedTitle}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {L.includedFeatures.map((feature, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: 18, color: "var(--success)", flexShrink: 0 }}>check_circle</span>
                <span style={{ fontSize: 14, lineHeight: 1.5, color: "var(--text-list)" }}>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.faqTag}</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>{L.faqH2}</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {L.faqs.map((faq, i) => (
              <div key={i} style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 32 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "var(--text)", marginBottom: 16 }}>{faq.q}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)", margin: 0 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "var(--bg)" }}>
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
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
