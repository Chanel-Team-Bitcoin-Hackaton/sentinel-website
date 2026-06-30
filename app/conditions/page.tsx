"use client";
import PageLayout from "../components/PageLayout";
import { useLanguage } from "../components/LanguageContext";
import { translations } from "../lib/translations";

export default function ConditionsPage() {
  const { lang } = useLanguage();
  const L = translations[lang].conditions;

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
          {L.sections.map(({ title, body, list }) => (
            <div key={title}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "var(--text)", marginBottom: 16 }}>{title}</h2>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: "var(--text-dim)", marginBottom: list ? 12 : 0 }}>{body}</p>
              {list && (
                <ul style={{ paddingLeft: 20, color: "var(--text-dim)", fontSize: 15, lineHeight: 1.65, display: "flex", flexDirection: "column", gap: 8 }}>
                  {list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
