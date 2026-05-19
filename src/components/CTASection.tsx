"use client";

import { useState } from "react";

export default function CTASection() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      style={{
        background: "#252222",
        padding: "160px 40px",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "clamp(36px, 5vw, 64px)",
          color: "#f7f7ef",
          fontWeight: 400,
          margin: 0,
          lineHeight: 1.15,
        }}
      >
        Let&apos;s automate your business.
      </h2>

      <p
        style={{
          fontFamily: "var(--font-lato), sans-serif",
          fontSize: "clamp(16px, 2vw, 22px)",
          color: "#606060",
          marginTop: 24,
          marginBottom: 0,
          lineHeight: 1.6,
        }}
      >
        Book a free 30-minute discovery call.
      </p>

      <a
        href="mailto:hello@alex.ai"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "inline-block",
          marginTop: 48,
          padding: "16px 48px",
          background: hovered ? "#252222" : "#f7f7ef",
          color: hovered ? "#f7f7ef" : "#252222",
          border: hovered ? "1px solid #f7f7ef" : "1px solid #f7f7ef",
          fontFamily: "var(--font-lato), sans-serif",
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: "2px",
          textTransform: "uppercase",
          textDecoration: "none",
          borderRadius: 0,
          transition: "background 0.2s ease, color 0.2s ease",
          cursor: "pointer",
        }}
      >
        Book a Call
      </a>
    </section>
  );
}
