"use client";
import PageLayout from "./components/PageLayout";

export default function LandingPage() {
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
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>SENTINEL · HEARTBEAT ACTIF</span>
            </div>
            <h1 className="hero-h1" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 64, lineHeight: 1.04, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 26 }}>
              Votre héritage numérique,<br />
              <span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>protégé par Bitcoin.</span>
            </h1>
            <p style={{ fontSize: 19, lineHeight: 1.62, letterSpacing: "-0.006em", color: "var(--text-dim)", maxWidth: 520, marginBottom: 38 }}>
              Transmettez automatiquement vos informations essentielles grâce à une preuve de vie cryptographique sur le réseau Lightning. Sans tiers de confiance, sans frais de garde.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 54 }}>
              <button className="btn-primary">
                Créer mon testament
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
              </button>
              <button className="btn-ghost">
                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>play_circle</span>
                Voir la démonstration
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 34, paddingTop: 30, borderTop: "1px solid var(--hairline)", maxWidth: 520 }}>
              {[
                { val: "256-bit", label: "Chiffrement AES" },
                { val: "0 sat", label: "Frais de garde" },
                { val: "∞", label: "Résilience" },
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
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LE PROTOCOLE</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 18 }}>Une transition en toute sérénité</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)" }}>Trois étapes pour garantir que vos actifs parviennent aux bonnes personnes, quoi qu'il arrive.</p>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          {/* Step 1 */}
          <div className="step-card">
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 22 }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--accent-ink)" }}>1</div>
              <div style={{ height: 1, flex: 1, background: "var(--border)" }} />
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>Configurez vos secrets</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>Importez vos phrases de récupération, mots de passe et documents sensibles dans votre coffre-fort local chiffré.</p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
              {["Seed phrases (BIP39)", "Identifiants & accès cloud", "Instructions privées"].map(item => (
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
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>Choisissez vos délais</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>Déterminez après combien de temps sans « battement de cœur » vos données doivent être libérées.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
              {[{ days: "30", active: false }, { days: "60", active: true }, { days: "90", active: false }].map(({ days, active }) => (
                <div key={days} style={{ padding: "14px 0", textAlign: "center", border: `1px solid ${active ? "rgba(var(--accent-rgb),0.5)" : "var(--border-strong)"}`, background: active ? "rgba(var(--accent-rgb),0.08)" : "transparent", borderRadius: 10 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 18, color: active ? "var(--accent-ink)" : "var(--text)" }}>{days}</div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: "0.1em", color: active ? "var(--accent-ink)" : "var(--text-muted)", marginTop: 4 }}>JOURS</div>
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
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 23, letterSpacing: "-0.01em", color: "var(--text)", marginBottom: 12 }}>Prouvez votre vie</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 22 }}>Chaque semaine, un simple paiement de 1 satoshi via Lightning réinitialise votre compteur Sentinel.</p>
            <div style={{ background: "var(--panel-inner)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(var(--accent-rgb),0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: "var(--accent)" }}>bolt</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ height: 6, width: "100%", background: "var(--border)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "72%", background: "linear-gradient(90deg,var(--accent),var(--accent-soft))", borderRadius: 99 }} />
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.06em", color: "var(--text-muted)", marginTop: 8 }}>PROCHAIN HEARTBEAT · 4 JOURS</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ZERO KNOWLEDGE */}
      <section id="securite" style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div className="arch-grid" style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>ARCHITECTURE</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 20 }}>
              Une conception <span style={{ fontStyle: "italic" }}>Zero-Knowledge</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 38 }}>
              Nous ne possédons pas vos clés. Nous ne voyons pas vos secrets. Tout est chiffré localement sur votre machine avant d'être distribué sur notre infrastructure.
            </p>
            <div className="arch-features" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { icon: "verified_user", title: "Chiffrement client", desc: "Vos données quittent le navigateur déjà chiffrées en AES-256-GCM." },
                { icon: "vpn_key", title: "Zéro connaissance", desc: "Aucun administrateur ne peut accéder au contenu de votre coffre." },
                { icon: "hub", title: "Décentralisation", desc: "Le réseau Lightning fournit une preuve d'existence infalsifiable." },
                { icon: "terminal", title: "Open source", desc: "Le code de notre client est auditable par tous sur GitHub." },
              ].map(({ icon, title, desc }) => (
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
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />ENCRYPTED
                </span>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.9, color: "var(--text-faint)", wordBreak: "break-all" }}>
                f3b2 a8e1 99c0 d7b6 f1a2 3e4d 0b9c 8f7e 6d5a 4c3b 2a19 0e9f 8d7c 6b5a 4321 f1a2 3e4d 0b9c 8f7e 6d5a
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 24 }}>
                <div style={{ flex: 1, height: 4, background: "var(--border)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "100%", background: "linear-gradient(90deg,var(--accent),var(--accent-soft))", animation: "glowfade 3s ease-in-out infinite" }} />
                </div>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--text-dim)" }}>SECURE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "110px 40px", display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 56, alignItems: "start" }} className="testimonials-grid">
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>CONFIANCE</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 37, lineHeight: 1.15, letterSpacing: "-0.018em", color: "var(--text)", marginBottom: 18 }}>
            Ils nous confient<br />leur futur.
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--text-dim)", marginBottom: 28 }}>Des investisseurs Bitcoin de la première heure aux entrepreneurs tech d'aujourd'hui.</p>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex" }}>
              {["J","M","A"].map((l, i) => (
                <div key={l} style={{ width: 38, height: 38, borderRadius: "50%", border: "2px solid var(--bg)", background: i===1?"rgba(var(--accent-rgb),0.25)":"var(--avatar-bg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: i===1?"var(--accent-ink)":"var(--text-body)", marginLeft: i>0?-12:0 }}>{l}</div>
              ))}
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-muted)" }}>+ 12 000 gardiens</span>
          </div>
        </div>
        <div className="testimonials-cards" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {[
            { quote: "« Sentinel a résolu ma plus grande angoisse : que devient mon Bitcoin si je disparais demain ? Le heartbeat via Lightning est tout simplement génial. »", name: "Alexandre D.", role: "Entrepreneur Web3" },
            { quote: "« Une interface épurée pour une technologie complexe. J'apprécie que mes bénéficiaires n'aient rien à payer : tout est pré-configuré. »", name: "Sarah K.", role: "Bitcoin Investor" },
          ].map(({ quote, name, role }) => (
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
            Commencez à protéger votre héritage<br />
            <span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>en quelques minutes.</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>Aucune carte bancaire. Vos secrets ne quittent jamais votre appareil en clair.</p>
          <button className="btn-primary" style={{ fontSize: 15, padding: "15px 30px" }}>
            Créer mon testament
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
          </button>
        </div>
      </section>
    </PageLayout>
  );
}
