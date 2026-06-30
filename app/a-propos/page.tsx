"use client";
import PageLayout from "../components/PageLayout";

export default function AProposPage() {
  return (
    <PageLayout>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>À PROPOS</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            Protéger votre futur,<br /><span style={{ fontStyle: "italic", color: "var(--accent-ink)" }}>sans intermédiaire.</span>
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)" }}>
            Notre mission est de fournir une solution souveraine pour la transmission des actifs numériques, conçue pour résister à l'épreuve du temps.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 80 }}>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 40 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--accent-ink)", marginBottom: 20 }}>public</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>Notre Vision</h3>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Entre 2 et 4 millions de Bitcoin sont perdus à jamais car leurs propriétaires n'avaient pas de plan de succession adéquat. Les solutions existantes sont soit chères, soit custodial, soit complexes. 
              Sentinel a été pensé pour le marché francophone et l'Afrique de l'Ouest, mais sa portée est mondiale : rendre la transmission intergénérationnelle simple, peu coûteuse, et cryptographiquement prouvée.
            </p>
          </div>
          
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 40 }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--success)", marginBottom: 20 }}>verified</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>Notre Philosophie</h3>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              "Don't trust, verify." Sentinel applique ce mantra au domaine légal. Nous refusons le modèle des tiers de confiance traditionnels. 
              Le déclenchement d'un héritage ne devrait pas dépendre d'un comité d'êtres humains ou d'actes payants récurrents, mais plutôt de règles mathématiques inaltérables ancrées dans la blockchain.
            </p>
          </div>
        </div>

        <div style={{ textAlign: "center", borderTop: "1px solid var(--border)", paddingTop: 80 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "var(--text)", marginBottom: 16 }}>L'Équipe CHANEL</h2>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto 32px" }}>
            Nés du Bitcoin Mastermind Hackathon 2026, nous sommes des cypherpunks, des développeurs et des optimistes. 
          </p>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--text-muted)", letterSpacing: "0.1em" }}>
            CONÇU À COTONOU, BÉNIN · DÉPLOYÉ SUR BITCOIN
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
