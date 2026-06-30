"use client";
import PageLayout from "../components/PageLayout";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function ConfidentialitePage() {
  const { lang } = useLanguage();
  const L = translations[lang].confidentialite;

  return (
    <PageLayout>
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "100px 40px" }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: "0.24em", color: "var(--accent-ink)", marginBottom: 18 }}>{L.tag}</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 500, fontSize: 48, lineHeight: 1.1, color: "var(--text)", marginBottom: 24 }}>
            {L.h1}
          </h1>
          <p style={{ fontSize: 16, color: "var(--text-dim)" }}>{L.lastUpdate}</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {/* Section 1: Zero-Knowledge — body with strong emphasis */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{L.sections[0].title}</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>
              {lang === "fr"
                ? <>Contrairement à la majorité des services en ligne, Sentinel est conçu de manière à ce que <strong>nous ne puissions pas lire vos données sensibles</strong>. Tous vos secrets (seed phrases, documents, mots de passe) sont chiffrés localement dans votre navigateur en utilisant AES-256-GCM et PBKDF2 avant d'être transmis à nos serveurs.</>
                : <>Unlike most online services, Sentinel is designed so that <strong>we cannot read your sensitive data</strong>. All your secrets (seed phrases, documents, passwords) are encrypted locally in your browser using AES-256-GCM and PBKDF2 before being transmitted to our servers.</>
              }
            </p>
          </div>

          {/* Section 2: Data collected — body + list with strong labels */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{L.sections[1].title}</h2>
            <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: 12 }}>{L.sections[1].body}</p>
            <ul style={{ paddingLeft: 20, color: "var(--text-dim)", fontSize: 15, lineHeight: 1.65, display: "flex", flexDirection: "column", gap: 8 }}>
              {(L.sections[1].list as ReadonlyArray<{ strong: string; rest: string }>).map((item, i) => (
                <li key={i}><strong>{item.strong}</strong>{item.rest}</li>
              ))}
            </ul>
          </div>

          {/* Sections 3 & 4: plain body */}
          {[L.sections[2], L.sections[3]].map(({ title, body }) => (
            <div key={title}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{title}</h2>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)" }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
