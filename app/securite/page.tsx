"use client";
import PageLayout from "../components/PageLayout";
import Link from "next/link";

const CRYPTO_STACK = [
  {
    icon: "encrypted",
    title: "AES-256-GCM",
    subtitle: "Chiffrement symétrique",
    desc: "Chiffrement de vos secrets dans votre navigateur, avant tout envoi réseau. Le serveur Sentinel ne reçoit que le blob chiffré — jamais les données en clair.",
    tag: "WEB CRYPTO API",
  },
  {
    icon: "key",
    title: "PBKDF2",
    subtitle: "Dérivation de clé renforcée",
    desc: "100 000 itérations, SHA-256, sel aléatoire de 16 bytes. Remplace un simple SHA256 pour éliminer toute attaque brute-force offline sur le blob chiffré.",
    tag: "100K ITÉRATIONS",
  },
  {
    icon: "verified_user",
    title: "HMAC-SHA256",
    subtitle: "Validation des webhooks",
    desc: "Chaque notification de paiement Lightning (LNbits) est vérifiée par signature HMAC-SHA256. Impossible de simuler un heartbeat sans la clé secrète du webhook.",
    tag: "ANTI-SPOOFING",
  },
  {
    icon: "link",
    title: "OP_RETURN Bitcoin",
    subtitle: "Ancrage permanent",
    desc: "Deux transactions Bitcoin : à la configuration et au déclenchement. Le hash de votre testament est gravé dans la blockchain — vérifiable par quiconque, pour toujours.",
    tag: "IMMUABLE",
  },
];

const FLOW_STEPS = [
  { n: "1", code: "mot_secret → importKey(Web Crypto API)", label: "Saisie du mot secret", desc: "Le mot secret n'est jamais envoyé au serveur. Il reste dans votre navigateur le temps du chiffrement." },
  { n: "2", code: "clé = PBKDF2(keyMaterial, salt, 100_000, SHA-256)", label: "Dérivation de clé", desc: "PBKDF2 rend la dérivation de clé coûteuse — une attaque brute-force nécessiterait des années." },
  { n: "3", code: "blob = AES-256-GCM(secrets_JSON, clé, iv)", label: "Chiffrement local", desc: "Vos secrets sont chiffrés en AES-256-GCM dans votre navigateur. Sans la clé, le blob est illisible." },
  { n: "4", code: "POST { blob_chiffré, iv, salt } → serveur", label: "Envoi au serveur", desc: "Seuls le blob chiffré, l'IV et le sel sont transmis. La clé et le mot secret ne quittent jamais votre appareil." },
];

const LIMITS = [
  { constraint: "Déclenchement", mvp: "Cron job serveur (SPOF)", v2: "CLTV Bitcoin natif (OP_CHECKLOCKTIMEVERIFY)" },
  { constraint: "Authentification", mvp: "Email + mot de passe", v2: "LNURL-auth (wallet Lightning)" },
  { constraint: "Backup des blobs", mvp: "Serveur Sentinel uniquement", v2: "IPFS / Arweave (EV-05)" },
  { constraint: "Base de données", mvp: "SQLite", v2: "PostgreSQL (pré-Mainnet)" },
  { constraint: "Bénéficiaires", mvp: "1 seul", v2: "Multi-bénéficiaires (EV-01)" },
];

export default function SecuritePage() {
  return (
    <PageLayout>
      {/* HERO */}
      <section style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px 80px" }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>SÉCURITÉ</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 56, lineHeight: 1.06, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 22, maxWidth: 720 }}>
            Zéro confiance.<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>Zéro compromis.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 620, marginBottom: 36 }}>
            Sentinel a été conçu avec un principe fondamental : <strong style={{ color: "var(--text-soft)" }}>nous ne devons pas avoir accès à vos secrets, même si nous le voulions.</strong> Tout chiffrement et déchiffrement se produit dans votre navigateur, via la Web Crypto API native.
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
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>PRINCIPE ZERO-KNOWLEDGE</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              Ce que Sentinel<br /><span style={{ fontStyle: "italic" }}>ne voit jamais.</span>
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 32 }}>
              Notre serveur stocke des blobs chiffrés opaques. Sans votre mot secret, ils sont indéchiffrables — même pour nous, même sous contrainte légale.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Vos secrets en clair", detail: "Chiffrés localement avant tout envoi réseau" },
                { label: "Votre mot secret (25ème mot)", detail: "Jamais transmis, jamais stocké côté serveur" },
                { label: "La clé de déchiffrement", detail: "Dérivée via PBKDF2 dans votre navigateur uniquement" },
              ].map(({ label, detail }) => (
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
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.18em", color: "var(--text-muted)", marginBottom: 16 }}>CE QUE LE SERVEUR REÇOIT</div>
              {[
                { key: "blob_chiffré", value: "f3b2a8e199c0d7b6f1a23e4d…", accent: false },
                { key: "iv", value: "a1b2c3d4e5f6…", accent: false },
                { key: "salt", value: "9f8e7d6c5b4a…", accent: false },
              ].map(({ key, value }) => (
                <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--accent-ink)" }}>{key}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-faint)" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: 20, padding: 14, background: "rgba(var(--success-rgb),0.08)", border: "1px solid rgba(var(--success-rgb),0.2)", borderRadius: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span className="material-symbols-outlined filled" style={{ fontSize: 16, color: "var(--success)" }}>check_circle</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: "var(--success)", letterSpacing: "0.1em" }}>ZERO KNOWLEDGE VALIDÉ</span>
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.5 }}>Sans le mot secret du bénéficiaire, ce blob est mathématiquement indéchiffrable.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STACK CRYPTO */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>STACK CRYPTOGRAPHIQUE</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Chaque couche a son rôle</h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 560, margin: "0 auto" }}>Des primitives cryptographiques éprouvées, nativement disponibles dans votre navigateur.</p>
          </div>
          <div className="arch-features" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
            {CRYPTO_STACK.map(({ icon, title, subtitle, desc, tag }) => (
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
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>FLUX DE CHIFFREMENT</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Du mot secret au blob chiffré</h2>
          <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>4 étapes, 100% dans votre navigateur. Votre mot secret ne quitte jamais votre appareil.</p>
        </div>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", flexDirection: "column", gap: 0 }}>
          {FLOW_STEPS.map(({ n, code, label, desc }, i) => (
            <div key={n} style={{ display: "flex", gap: 0 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 24 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(var(--accent-rgb),0.12)", border: "1px solid rgba(var(--accent-rgb),0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display', serif", fontSize: 18, color: "var(--accent-ink)", flexShrink: 0 }}>{n}</div>
                {i < FLOW_STEPS.length - 1 && <div style={{ width: 1, flex: 1, minHeight: 32, background: "var(--border)", margin: "8px 0" }} />}
              </div>
              <div style={{ paddingBottom: i < FLOW_STEPS.length - 1 ? 32 : 0, flex: 1 }}>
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
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>PREUVES PERMANENTES</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, color: "var(--text)", marginBottom: 18 }}>Gravé sur Bitcoin.<br /><span style={{ fontStyle: "italic" }}>Pour toujours.</span></h2>
            <p style={{ fontSize: 17, lineHeight: 1.62, color: "var(--text-dim)", maxWidth: 560, margin: "0 auto" }}>Deux transactions Bitcoin et une note Nostr constituent une preuve publique et inaltérable de votre engagement.</p>
          </div>
          <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {[
              {
                icon: "settings",
                label: "ANCRAGE · CONFIGURATION",
                title: "À la création du testament",
                code: "OP_RETURN SHA256(\n  testament_id +\n  beneficiary_email +\n  delay_days +\n  timestamp\n)",
                desc: "Preuve publique que votre testament existe, avec votre configuration, à une date précise. Vérifiable sur mempool.space.",
              },
              {
                icon: "send",
                label: "ANCRAGE · DÉCLENCHEMENT",
                title: "Au déclenchement automatique",
                code: "OP_RETURN SHA256(\n  testament_id +\n  triggered_at +\n  last_heartbeat_preimage\n)",
                desc: "Preuve que le déclenchement a bien eu lieu, incluant la preimage du dernier heartbeat connu. Immuable.",
              },
              {
                icon: "public",
                label: "NOSTR · MESSAGE SIGNÉ",
                title: "Publication décentralisée",
                code: '"Sa sentinelle n\'a reçu aucun\nsigne de vie depuis le 29 juin.\nPreuve Bitcoin : txid a3f5e2b8…"',
                desc: "Message signé avec la clé Nostr du testateur, publié sur les relays. Survit à la fermeture de Sentinel. Vérifiable par quiconque.",
              },
            ].map(({ icon, label, title, code, desc }) => (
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
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>TRANSPARENCE</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 41, lineHeight: 1.1, color: "var(--text)", marginBottom: 20 }}>
              Limites du MVP<br /><span style={{ fontStyle: "italic", color: "var(--text-dim)" }}>& roadmap V2.</span>
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)" }}>Nous documentons nos limites actuelles avec transparence. Chaque contrainte est une priorité de la V2.</p>
          </div>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderBottom: "1px solid var(--border)" }}>
              {["Contrainte", "MVP actuel", "Évolution V2"].map(h => (
                <div key={h} style={{ padding: "14px 20px", fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color: "var(--text-muted)" }}>{h}</div>
              ))}
            </div>
            {LIMITS.map(({ constraint, mvp, v2 }, i) => (
              <div key={constraint} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, borderBottom: i < LIMITS.length - 1 ? "1px solid var(--border)" : "none", transition: "background .2s" }} className="table-row">
                <div style={{ padding: "16px 20px", fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{constraint}</div>
                <div style={{ padding: "16px 20px", fontSize: 13, color: "var(--text-muted)", fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>{mvp}</div>
                <div style={{ padding: "16px 20px", fontSize: 11, color: "var(--success)", fontFamily: "'JetBrains Mono', monospace" }}>{v2}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ borderTop: "1px solid var(--border)", background: "var(--bg-soft)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "90px 40px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 39, lineHeight: 1.15, color: "var(--text)", marginBottom: 16 }}>
            Vos secrets,<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>protégés par des mathématiques.</span>
          </h2>
          <p style={{ fontSize: 16, color: "var(--text-dim)", marginBottom: 32 }}>Aucune carte bancaire. Open source. Vérifiable par tous.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn-primary" style={{ fontSize: 15, padding: "15px 30px" }}>
              Créer mon testament
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
            </button>
            <Link href="/tarifs" className="btn-ghost" style={{ fontSize: 15, padding: "15px 30px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 9 }}>
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
