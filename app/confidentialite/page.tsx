"use client";
import PageLayout from "../components/PageLayout";

export default function ConfidentialitePage() {
  return (
    <PageLayout>
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LÉGAL</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            Politique de Confidentialité
          </h1>
          <p style={{ fontSize: 16, color: "var(--text-dim)" }}>Dernière mise à jour : 30 Juin 2026</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>1. Principe Zero-Knowledge</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Contrairement à la majorité des services en ligne, Sentinel est conçu de manière à ce que <strong>nous ne puissions pas lire vos données sensibles</strong>. Tous vos secrets (seed phrases, documents, mots de passe) sont chiffrés localement dans votre navigateur en utilisant AES-256-GCM et PBKDF2 avant d'être transmis à nos serveurs.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>2. Données collectées</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 12 }}>Nous collectons uniquement les informations nécessaires au fonctionnement du service :</p>
            <ul style={{ paddingLeft: 20, color: "var(--text-dim)", fontSize: 15, lineHeight: 1.65, display: "flex", flexDirection: "column", gap: 8 }}>
              <li><strong>Informations de compte :</strong> Adresse email du testateur.</li>
              <li><strong>Informations du bénéficiaire :</strong> Nom complet, adresse email, et numéro de téléphone (optionnel, pour les alertes SMS).</li>
              <li><strong>Données chiffrées :</strong> Blobs cryptographiques (illisibles pour nous), vecteurs d'initialisation (IV) et sels.</li>
              <li><strong>Preuves de paiement :</strong> Informations relatives aux paiements Lightning (preimages) utilisées comme preuves de vie.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>3. Finalité du traitement</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Vos données ne sont utilisées que pour exécuter les instructions de votre testament numérique. Nous ne vendons, ne louons, ni ne partageons vos informations personnelles avec des tiers à des fins publicitaires ou commerciales.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>4. Ancrage sur la Blockchain</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Notez que les hashs cryptographiques de vos contrats sont inscrits publiquement sur la blockchain Bitcoin (via <code>OP_RETURN</code>) et potentiellement sur le réseau Nostr pour garantir leur immuabilité. Ces empreintes ne permettent pas de déduire le contenu de vos secrets.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
