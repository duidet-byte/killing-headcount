"use client";
import type { CSSProperties } from "react";

function AlexLogoWhite() {
  return (
    <svg
      width="120"
      height="45"
      viewBox="0 0 120 45"
      aria-label="ALEX"
      role="img"
    >
      <defs>
        <path id="footer-arc" d="M 5 40 Q 60 5 115 40" />
      </defs>
      <text
        fontFamily="var(--font-lato), Arial, Helvetica, sans-serif"
        fontSize="13"
        fontWeight="900"
        letterSpacing="3"
        fill="white"
      >
        <textPath href="#footer-arc">ALEX</textPath>
      </text>
    </svg>
  );
}

interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "This Site",
    links: [
      { label: "Back to Top", href: "#top" },
      { label: "Work", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "My Products",
    links: [
      { label: "AI Operating System", href: "#ai-operating-system" },
      { label: "Content Automations", href: "#content-automations" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Twitter/X", href: "https://x.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

const columnHeadingStyle: CSSProperties = {
  fontFamily: "var(--font-lato), Arial, Helvetica, sans-serif",
  fontSize: "12px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "var(--dim-grey)",
  marginBottom: "20px",
  fontWeight: 700,
};

const linkBaseStyle: CSSProperties = {
  fontFamily: "var(--font-lora), Georgia, serif",
  fontSize: "16px",
  color: "var(--creamy-white)",
  textDecoration: "none",
  display: "block",
  marginBottom: "16px",
  transition: "color 0.2s ease",
};

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--rich-black)",
        color: "var(--creamy-white)",
        padding: "60px 40px 40px",
      }}
    >
      {/* Top row: logo + columns */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "40px",
          marginBottom: "60px",
        }}
      >
        {/* Logo */}
        <a href="/" aria-label="Home" style={{ flexShrink: 0 }}>
          <AlexLogoWhite />
        </a>

        {/* Columns */}
        <div
          style={{
            display: "flex",
            gap: "clamp(32px, 6vw, 80px)",
            flexWrap: "wrap",
          }}
        >
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} style={{ minWidth: "140px" }}>
              <p style={columnHeadingStyle}>{col.heading}</p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {col.links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      style={linkBaseStyle}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "var(--dim-grey)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color =
                          "var(--creamy-white)";
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <p
        style={{
          fontFamily: "var(--font-lato), Arial, Helvetica, sans-serif",
          fontSize: "12px",
          color: "var(--dim-grey)",
          margin: 0,
          borderTop: "1px solid #3a3636",
          paddingTop: "24px",
        }}
      >
        Copyright &copy; 2025 Alex. All rights reserved.
      </p>
    </footer>
  );
}
