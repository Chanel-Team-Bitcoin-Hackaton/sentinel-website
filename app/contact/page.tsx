"use client";
import PageLayout from "../components/PageLayout";

export default function ContactPage() {
  return (
    <PageLayout>
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>NOUS PARLER</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            Contact
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: "var(--text-dim)", maxWidth: 540, margin: "0 auto" }}>
            Que vous ayez une question technique, une suggestion, ou besoin d'aide avec votre configuration.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 64 }}>
          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, textAlign: "center" }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--text-dim)", marginBottom: 16 }}>email</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--text)", marginBottom: 8 }}>Email</h3>
            <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>Support technique & général</p>
            <a href="mailto:support@sentinel-legacy.com" style={{ fontSize: 15, color: "var(--accent-ink)", textDecoration: "none", fontWeight: 500 }}>support@sentinel-legacy.com</a>
          </div>

          <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 32, textAlign: "center" }}>
            <span className="material-symbols-outlined filled" style={{ fontSize: 32, color: "var(--text-dim)", marginBottom: 16 }}>forum</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "var(--text)", marginBottom: 8 }}>Communauté Nostr</h3>
            <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 16 }}>Rejoignez nos discussions</p>
            <a href="#" style={{ fontSize: 15, color: "var(--accent-ink)", textDecoration: "none", fontWeight: 500 }}>npub1sentinel...</a>
          </div>
        </div>

        <div style={{ background: "var(--bg-soft)", border: "1px solid var(--border-strong)", borderRadius: 16, padding: 40 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 24 }}>Envoyez-nous un message</h3>
          <form style={{ display: "flex", flexDirection: "column", gap: 20 }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>Nom</label>
                <input type="text" style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15 }} placeholder="Satoshi N." />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>Email</label>
                <input type="email" style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15 }} placeholder="satoshi@gmx.com" />
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-dim)" }}>Message</label>
              <textarea rows={5} style={{ padding: "12px 16px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text)", fontSize: 15, resize: "vertical" }} placeholder="Comment puis-je..."></textarea>
            </div>
            <button className="btn-primary" style={{ alignSelf: "flex-start", padding: "12px 24px" }}>
              Envoyer le message
            </button>
          </form>
        </div>
      </section>
    </PageLayout>
  );
}
