"use client";

import { useState } from "react";

interface NavbarProps {
  darkMode?: boolean;
}

function AlexLogo({ white = false }: { white?: boolean }) {
  return (
    <svg
      width="120"
      height="45"
      viewBox="0 0 120 45"
      aria-label="ALEX"
      role="img"
    >
      <defs>
        <path id="navbar-arc" d="M 5 40 Q 60 5 115 40" />
      </defs>
      <text
        fontFamily="var(--font-lato), Arial, Helvetica, sans-serif"
        fontSize="13"
        fontWeight="900"
        letterSpacing="3"
        fill={white ? "white" : "var(--rich-black)"}
      >
        <textPath href="#navbar-arc">ALEX</textPath>
      </text>
    </svg>
  );
}

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ darkMode = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuColor = darkMode
    ? "var(--creamy-white)"
    : "var(--rich-black)";

  return (
    <>
      {/* Main navbar */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "24px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          background: "transparent",
          pointerEvents: "none",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          aria-label="Home"
          style={{ pointerEvents: "auto" }}
        >
          <AlexLogo white={darkMode} />
        </a>

        {/* Menu button */}
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "16px",
            color: menuColor,
            padding: 0,
            pointerEvents: "auto",
          }}
        >
          Menu
        </button>
      </header>

      {/* Full-screen menu overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            backgroundColor: "var(--rich-black)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            style={{
              position: "absolute",
              top: "24px",
              right: "40px",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "16px",
              color: "var(--creamy-white)",
            }}
          >
            Close
          </button>

          {/* Nav links */}
          <nav>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                textAlign: "center",
              }}
            >
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label} style={{ marginBottom: "24px" }}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "clamp(36px, 6vw, 56px)",
                      color: "var(--creamy-white)",
                      textDecoration: "none",
                      display: "block",
                      transition: "color 0.2s ease",
                    }}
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
          </nav>
        </div>
      )}
    </>
  );
}
