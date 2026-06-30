"use client";
import PageLayout from "../components/PageLayout";
import Link from "next/link";

const STEPS = [
  {
    n: "01",
    icon: "lock",
    title: "Configurez vos secrets",
    desc: "Importez dans votre coffre-fort local vos seed phrases Bitcoin (BIP39), mots de passe, documents PDF et messages personnels. Tout est chiffré dans votre navigateur — Sentinel ne voit jamais vos données en clair.",
    tags: ["SEED_PHRASE", "CREDENTIALS", "DOCUMENT", "TEXT"],
  },
  {
    n: "02",
    icon: "group",
    title: "Désignez votre bénéficiaire",
    desc: "Un seul bénéficiaire dans le MVP. Renseignez son nom complet et son email. Il recevra un email de bienvenue vous présentant le processus — sans aucun secret révélé.",
    tags: ["Email", "Nom complet", "SMS optionnel"],
  },
  {
    n: "03",
    icon: "schedule",
    title: "Choisissez le délai de déclenchement",
    desc: "30, 60 ou 90 jours — voire 6 mois. Si Sentinel ne détecte aucun heartbeat pendant ce délai, votre testament est automatiquement révélé à votre bénéficiaire.",
    tags: ["30 jours", "60 jours", "90 jours", "6 mois"],
  },
  {
    n: "04",
    icon: "bolt",
    title: "Prouvez votre vie chaque semaine",
    desc: "Sentinel vous envoie une micro-invoice Lightning de 1 satoshi. Vous la payez avec Phoenix, Breez ou tout wallet Lightning. La preimage révélée constitue une preuve cryptographique non-falsifiable de vie.",
    tags: ["1 satoshi", "Non-délégable", "Cryptographique"],
  },
  {
    n: "05",
    icon: "send",
    title: "Déclenchement automatique",
    desc: "Si vous ne répondez plus, Sentinel envoie des alertes à J-7, J-3 et J-1 avant le délai. Passé ce délai, votre bénéficiaire reçoit un email avec le lien d'accès. La preuve est gravée sur Bitcoin.",
    tags: ["Email", "SMS backup", "Nostr", "OP_RETURN"],
  },
];

const ACTORS = [
  {
    icon: "person",
    role: "TESTATEUR",
    title: "Vous",
    desc: "Configure le testament une fois, paie 1 sat par semaine pour prouver qu'il est en vie. Transmet oralement le mot secret à son bénéficiaire.",
    color: "var(--accent-ink)",
    bg: "rgba(var(--accent-rgb),0.10)",
    border: "rgba(var(--accent-rgb),0.25)",
  },
  {
    icon: "shield",
    role: "SENTINEL",
    title: "L'application",
    desc: "Génère les invoices Lightning hebdomadaires, surveille les heartbeats, déclenche automatiquement si le délai est dépassé. Ancre les preuves sur Bitcoin et Nostr.",
    color: "var(--success)",
    bg: "rgba(var(--success-rgb),0.08)",
    border: "rgba(var(--success-rgb),0.2)",
  },
  {
    icon: "group",
    role: "BÉNÉFICIAIRE",
    title: "Vos proches",
    desc: "Reçoit une notification à votre déclenchement. Entre le mot secret reçu oralement. Accède aux secrets déchiffrés — sans wallet ni connaissance crypto requise.",
    color: "var(--text-dim)",
    bg: "var(--panel)",
    border: "var(--border-strong)",
  },
];

export default function FonctionnementPage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 80px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>FONCTIONNEMENT</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 22, maxWidth: 720 }}>
            Comment Sentinel<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>protège votre héritage.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 620, marginBottom: 36 }}>
            Sentinel est un testament numérique sur Bitcoin. Tant que vous êtes en vie, une sentinelle silencieuse attend. Elle vous envoie une micro-invoice Lightning chaque semaine — vous payez 1 sat pour dire <em style={{ color: "var(--text-soft)" }}>"je suis là"</em>. Le jour où vous ne répondez plus, vos secrets chiffrés sont révélés automatiquement aux personnes que vous avez désignées.
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "7px 14px", background: "rgba(var(--bg-rgb),0.7)", border: "1px solid rgba(var(--accent-rgb),0.3)", borderRadius: 999 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--success)", display: "inline-block", animation: "sentpulse 2.4s infinite" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)" }}>AUCUN INTERMÉDIAIRE · DÉCLENCHEMENT DÉTERMINISTE</span>
          </div>
        </div>
      </section>

      {/* HEARTBEAT MECHANISM */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LE MÉCANISME CENTRAL</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.12, color: "var(--text)", marginBottom: 18 }}>Le Heartbeat Lightning</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 640, margin: "0 auto" }}>La seule preuve de vie que Sentinel accepte est une preimage Lightning produite par votre wallet. Aucun humain ne peut la produire à votre place.</p>
        </div>

        {/* Flow diagram */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, justifyContent: "center", flexWrap: "wrap", gap: 0 }}>
          {[
            { icon: "receipt", label: "Invoice 1 sat", sub: "Envoyée par Sentinel", accent: false },
            { icon: "bolt", label: "Vous payez", sub: "Via Phoenix / Breez", accent: true },
            { icon: "key", label: "Preimage révélée", sub: "SHA256⁻¹(payment_hash)", accent: false },
            { icon: "verified", label: "Heartbeat validé", sub: "last_heartbeat = now()", accent: false },
            { icon: "schedule", label: "Compteur réinitialisé", sub: "next_checkin = +7 jours", accent: false },
          ].map(({ icon, label, sub, accent }, i) => (
            <div key={label} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "24px 20px", background: accent ? "rgba(var(--accent-rgb),0.10)" : "var(--panel)", border: `1px solid ${accent ? "rgba(var(--accent-rgb),0.4)" : "var(--border)"}`, borderRadius: 16, minWidth: 120, transition: "transform .2s" }}>
                <span className="material-symbols-outlined filled" style={{ fontSize: 26, color: accent ? "var(--accent)" : "var(--text-dim)" }}>{icon}</span>
                <div style={{ fontWeight: 600, fontSize: 13, color: accent ? "var(--accent-ink)" : "var(--text)", textAlign: "center" }}>{label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--text-muted)", textAlign: "center", letterSpacing: "0.04em" }}>{sub}</div>
              </div>
              {i < 4 && (
                <div style={{ display: "flex", alignItems: "center", padding: "0 8px" }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 20, color: "var(--border-strong)" }}>arrow_forward</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Rule */}
        <div style={{ marginTop: 48, background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 16, padding: 32, maxWidth: 720, margin: "48px auto 0" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.18em", color: "var(--accent-ink)", marginBottom: 16 }}>RÈGLE DE DÉCLENCHEMENT</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 15, lineHeight: 2, color: "var(--text-soft)", background: "var(--panel-inner)", borderRadius: 10, padding: "18px 22px" }}>
            <span style={{ color: "var(--text-muted)" }}>SI </span>
            <span style={{ color: "var(--accent-ink)" }}>now()</span>
            <span style={{ color: "var(--text-muted)" }}> &gt; </span>
            <span style={{ color: "var(--text)" }}>last_heartbeat</span>
            <span style={{ color: "var(--text-muted)" }}> + </span>
            <span style={{ color: "var(--text)" }}>delay_days</span>
            <br />
            <span style={{ color: "var(--text-muted)" }}>ALORS </span>
            <span style={{ color: "var(--success)" }}>déclencher le testament</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 16, lineHeight: 1.6 }}>Aucun humain dans la boucle de décision. Aucun arbitre. Aucun comité. Le déclenchement est purement déterministe.</p>
        </div>
      </section>

      {/* LES 3 ACTEURS */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LE SYSTÈME</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Les 3 acteurs</h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>Chaque acteur a un rôle précis, sans jamais que l'un n'ait à faire confiance à l'autre.</p>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {ACTORS.map(({ icon, role, title, desc, color, bg, border }) => (
              <div key={role} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 20, padding: 36 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: `${bg}`, border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 26, color }}>{icon}</span>
                </div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.2em", color, marginBottom: 10 }}>{role}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 24, color: "var(--text)", marginBottom: 14 }}>{title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 ÉTAPES */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "start" }} className="arch-grid">
          <div style={{ position: "sticky", top: 100 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>CONFIGURATION</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              Prêt en<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>5 étapes.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 32 }}>
              Un flux guidé, sans connaissance technique requise. Conçu pour que n'importe qui puisse configurer un testament numérique en moins de 15 minutes.
            </p>
            <button className="btn-primary">
              Commencer maintenant
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {STEPS.map(({ n, icon, title, desc, tags }) => (
              <div key={n} className="step-card" style={{ display: "flex", gap: 20 }}>
                <div style={{ flexShrink: 0 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 22, color: "var(--accent-ink)" }}>{icon}</span>
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color: "var(--text-muted)" }}>ÉTAPE {n}</span>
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
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LE SECRET UNIQUE</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              Le <span style={{ fontStyle: "italic" }}>25ème mot</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 28 }}>
              Il n'y a qu'un seul secret à retenir pour votre bénéficiaire. Ce mot fait deux travaux à la fois : il déchiffre votre coffre Sentinel <em>et</em> sert de passphrase BIP39 pour accéder à votre vrai wallet Bitcoin.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "lock_open", text: "Hashé en SHA256 → clé de déchiffrement du coffre Sentinel", ok: true },
                { icon: "account_balance_wallet", text: "Utilisé directement comme passphrase BIP39 → ouvre le vrai wallet Bitcoin", ok: true },
                { icon: "visibility_off", text: "Jamais stocké nulle part — uniquement dans la tête de votre bénéficiaire", ok: true },
              ].map(({ icon, text, ok }) => (
                <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 20, color: ok ? "var(--success)" : "var(--accent)", flexShrink: 0, marginTop: 1 }}>{icon}</span>
                  <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--text-list)" }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -40, background: "radial-gradient(circle at 50% 50%,rgba(var(--accent-rgb),0.12),transparent 65%)", filter: "blur(20px)" }} />
            <div style={{ position: "relative", background: "var(--panel)", border: "1px solid var(--border-strong)", borderRadius: 20, padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--accent-ink)", marginBottom: 4 }}>DÉRIVATION BIP39</div>
              {[
                { a: "24 mots seuls", arrow: "→", b: "wallet A (leurre)", ok: false },
                { a: '24 mots + "MonSecret1987"', arrow: "→", b: "wallet B (vrai wallet ₿)", ok: true },
              ].map(({ a, arrow, b, ok }) => (
                <div key={a} style={{ display: "flex", alignItems: "center", gap: 12, background: "var(--panel-inner)", borderRadius: 10, padding: "14px 16px", border: `1px solid ${ok ? "rgba(var(--accent-rgb),0.3)" : "var(--border)"}` }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-dim)", flex: 1 }}>{a}</span>
                  <span style={{ color: "var(--text-faint)", fontSize: 16 }}>{arrow}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: ok ? "var(--accent-ink)" : "var(--text-muted)" }}>{b}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: 10 }}>EXEMPLES DE ROBUSTESSE</div>
                {[
                  { word: '"Koko"', status: "REFUSÉ", ok: false },
                  { word: '"Adjovi"', status: "REFUSÉ", ok: false },
                  { word: '"Adjovi1987Coto"', status: "ACCEPTÉ", ok: true },
                  { word: '"MonChienKoko#29"', status: "FORT", ok: true },
                ].map(({ word, status, ok }) => (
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
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>DÉCLENCHEMENT</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Alertes avant révélation</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 520, margin: "0 auto" }}>Sentinel vous prévient bien à l'avance avant que votre testament ne soit déclenché.</p>
        </div>
        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20, maxWidth: 900, margin: "0 auto" }}>
          {[
            { day: "J−7", label: "Alerte préventive", desc: "Email d'avertissement : votre prochain heartbeat est dans 7 jours.", color: "var(--text-dim)", border: "var(--border)" },
            { day: "J−3", label: "Alerte urgente", desc: "Rappel critique : votre testament sera déclenché dans 3 jours.", color: "#F59E0B", border: "rgba(245,158,11,0.3)" },
            { day: "J−1", label: "Dernière chance", desc: "Dernière alerte avant déclenchement. Payez votre invoice Lightning maintenant.", color: "#EF4444", border: "rgba(239,68,68,0.3)" },
            { day: "J+0", label: "Déclenchement", desc: "Votre bénéficiaire reçoit le lien d'accès. Preuve ancrée sur Bitcoin.", color: "var(--success)", border: "rgba(var(--success-rgb),0.3)" },
          ].map(({ day, label, desc, color, border }) => (
            <div key={day} className="step-card" style={{ border: `1px solid ${border}`, textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, color, fontWeight: 500, marginBottom: 8 }}>{day}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color, marginBottom: 14 }}>{label}</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-dim)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 39, lineHeight: 1.15, color: "var(--text)", marginBottom: 16 }}>
            Prêt à configurer<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>votre testament numérique ?</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>Gratuit, sans carte bancaire. Configuré en 15 minutes.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 15, padding: "15px 30px" }}>
              Créer mon testament
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
            <Link href="/securite" className="btn-ghost" style={{ fontSize: 15, padding: "15px 30px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 9 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield</span>
              Architecture de sécurité
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
