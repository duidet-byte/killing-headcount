"use client";

import { useEffect, useRef } from "react";

const STEPS: string[] = [
  "Understand the business — discover where AI will have the highest impact on your revenue and time.",
  "Build fast — ship a working prototype in days, not months, so you can see real results immediately.",
  "Systemise everything — document and automate so the business runs without you being in the loop.",
  "Iterate and improve — gather data, refine the automations, and continuously unlock more leverage.",
];

function ProcessStep({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Set initial invisible state
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <p
      ref={ref}
      style={{
        fontFamily: "var(--font-lora), serif",
        fontSize: "clamp(20px, 3vw, 32px)",
        color: "#252222",
        lineHeight: 1.6,
        maxWidth: 900,
        margin: "0 auto",
        padding: "80px 40px",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      {text}
    </p>
  );
}

export default function ProcessSection() {
  return (
    <section
      style={{
        background: "#f7f7ef",
        padding: "120px 40px",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-lora), serif",
          fontSize: "clamp(48px, 6vw, 77px)",
          color: "#252222",
          textAlign: "left",
          maxWidth: 1000,
          margin: "0 auto",
          marginBottom: 120,
          fontWeight: 400,
          lineHeight: 1.1,
        }}
      >
        How I Work
      </h2>

      <div>
        {STEPS.map((step, i) => (
          <ProcessStep key={i} text={step} />
        ))}
      </div>
    </section>
  );
}
