"use client";
import PageLayout from "../components/PageLayout";

const PRICING_TIERS = [
  {
    name: "Gratuit",
    priceFCFA: "0",
    priceSats: "0",
    period: "pour toujours",
    desc: "Pour découvrir le testament numérique et sécuriser vos premiers secrets.",
    features: [
      { name: "1 bénéficiaire", ok: true },
      { name: "3 secrets maximum", ok: true },
      { name: "Délai minimum 30 jours", ok: true },
      { name: "Chiffrement client AES-256", ok: true },
      { name: "Ancrage Bitcoin Testnet", ok: false },
      { name: "Support technique", ok: false },
    ],
    buttonText: "Commencer gratuitement",
    highlight: false,
  },
  {
    name: "Standard",
    priceFCFA: "5 000",
    priceSats: "≈ 12 000",
    period: "par an",
    desc: "La protection complète pour votre héritage numérique. Recommandé.",
    features: [
      { name: "3 bénéficiaires", ok: true },
      { name: "Secrets illimités", ok: true },
      { name: "Tous délais (7 j à 6 mois)", ok: true },
      { name: "Chiffrement client AES-256", ok: true },
      { name: "Ancrage Bitcoin Mainnet", ok: true },
      { name: "Support par email", ok: true },
    ],
    buttonText: "Choisir Standard",
    highlight: true,
  },
  {
    name: "Premium",
    priceFCFA: "15 000",
    priceSats: "≈ 36 000",
    period: "par an",
    desc: "Pour les utilisateurs exigeants souhaitant une redondance maximale.",
    features: [
      { name: "Bénéficiaires illimités", ok: true },
      { name: "Secrets illimités", ok: true },
      { name: "Tous délais", ok: true },
      { name: "Proof of Life NFT (Ordinals)", ok: true },
      { name: "Backup décentralisé (IPFS)", ok: true },
      { name: "Support prioritaire 24/7", ok: true },
    ],
    buttonText: "Choisir Premium",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Comment fonctionne le paiement en satoshis ?",
    a: "Fidèles à l'esprit de Bitcoin, nous acceptons les paiements via le réseau Lightning. Aucune carte bancaire n'est requise. Vous scannez un QR code, vous payez en satoshis, et votre abonnement est activé instantanément. C'est anonyme et sans frontières.",
  },
  {
    q: "Que se passe-t-il si j'oublie de payer mon heartbeat de 1 satoshi ?",
    a: "Sentinel vous enverra des rappels par email et SMS (J-7, J-3, J-1) avant le déclenchement de votre testament. Le heartbeat est gratuit dans le plan de base, le satoshi sert uniquement de preuve cryptographique.",
  },
  {
    q: "Puis-je changer de plan plus tard ?",
    a: "Oui, vous pouvez passer d'un plan Gratuit à Standard ou Premium à tout moment. Vos secrets et bénéficiaires seront conservés de manière transparente.",
  },
  {
    q: "Qu'est-ce que l'ancrage Bitcoin Mainnet vs Testnet ?",
    a: "Dans le plan Gratuit (MVP), la preuve de votre testament est gravée sur le réseau de test de Bitcoin (Testnet4). Avec les plans Standard et Premium, la preuve est ancrée sur le réseau principal (Mainnet), garantissant une immuabilité absolue.",
  },
];

export default function TarifsPage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 80px", textAlign: "center" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>MODÈLE ÉCONOMIQUE</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 22, maxWidth: 800, margin: "0 auto 22px" }}>
            Commencez gratuitement.<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>Payez en sats.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 620, margin: "0 auto 36px" }}>
            Aucune carte bancaire requise. Payez votre abonnement directement en Bitcoin via le réseau Lightning. Simple, rapide et respectueux de votre vie privée.
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 14px", background: "rgba(var(--bg-rgb),0.7)", border: "1px solid rgba(var(--accent-rgb),0.3)", borderRadius: 999 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 16, color: "var(--accent-ink)" }}>bolt</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>LIGHTNING NETWORK SUPPORTÉ</span>
          </div>
        </div>
      </section>

      {/* PRICING TIERS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "stretch" }}>
          {PRICING_TIERS.map((tier) => (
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
                  LE PLUS CHOISI
                </div>
              )}
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "var(--text)", marginBottom: 16 }}>{tier.name}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 42, fontWeight: 600, color: "var(--text)", lineHeight: 1 }}>{tier.priceFCFA}</span>
                <span style={{ fontSize: 18, color: "var(--text-dim)" }}>FCFA</span>
                <span style={{ fontSize: 16, color: "var(--text-muted)" }}>/ {tier.period}</span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent-ink)", marginBottom: 24 }}>
                {tier.priceSats} sats
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 32, flex: 1 }}>{tier.desc}</p>
              
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 40px 0", display: "flex", flexDirection: "column", gap: 16 }}>
                {tier.features.map((feat, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: feat.ok ? "var(--success)" : "var(--border-strong)", flexShrink: 0 }}>
                      {feat.ok ? "check_circle" : "cancel"}
                    </span>
                    <span style={{ fontSize: 15, color: feat.ok ? "var(--text-list)" : "var(--text-muted)", textDecoration: feat.ok ? "none" : "line-through" }}>
                      {feat.name}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button
                className={tier.highlight ? "btn-primary" : "btn-ghost"}
                style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "16px 24px" }}
              >
                {tier.buttonText}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>FAQ</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Questions fréquentes</h2>
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {FAQS.map((faq, i) => (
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
            Prêt à sécuriser<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>votre avenir ?</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>Commencez gratuitement dès aujourd'hui. Upgradez quand vous le souhaitez.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 15, padding: "15px 30px" }}>
              Créer mon testament
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
