"use client";
import PageLayout from "../components/PageLayout";

export default function ConditionsPage() {
  return (
    <PageLayout>
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>LÉGAL</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            Conditions d'Utilisation
          </h1>
          <p style={{ fontSize: 16, color: "var(--text-dim)" }}>Dernière mise à jour : 30 Juin 2026</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>1. Acceptation des conditions</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              En utilisant le service Sentinel, vous acceptez d'être lié par les présentes Conditions d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>2. Responsabilité de l'utilisateur</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 12 }}>Vous êtes seul responsable de :</p>
            <ul style={{ paddingLeft: 20, color: "var(--text-dim)", fontSize: 15, lineHeight: 1.65, display: "flex", flexDirection: "column", gap: 8 }}>
              <li>La conservation de vos mots secrets (nous ne pouvons pas les récupérer en cas de perte).</li>
              <li>La validité des adresses email et numéros de téléphone de vos bénéficiaires.</li>
              <li>Le maintien de vos paiements Lightning ("Heartbeats") pour prouver votre inactivité si nécessaire.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>3. Déclenchement automatique</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Le service Sentinel repose sur des règles de déclenchement déterministes. Si le délai choisi s'écoule sans qu'aucun "Heartbeat" (preuve de vie) n'ait été détecté, la procédure de révélation au bénéficiaire est irrémédiablement enclenchée. Sentinel ne peut être tenu responsable des révélations survenues suite à l'absence de "Heartbeat".
            </p>
          </div>

          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>4. Limitation de responsabilité</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              Sentinel est fourni "tel quel". Nous ne saurions être tenus responsables de la perte de vos actifs si vous perdez vos clés de chiffrement, ou si la transmission échoue en raison de coordonnées de bénéficiaire obsolètes. La nature décentralisée de l'application transfère la souveraineté complète - et donc la responsabilité - à l'utilisateur.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
