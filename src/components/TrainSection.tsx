"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const WAGONS = [
  { src: "/images/train-cab-tldr.svg", alt: "AI OS locomotive", width: 300, height: 200 },
  { src: "/images/creative-direction.svg", alt: "AI OS", width: 250, height: 200 },
  { src: "/images/branding.svg", alt: "Content Marketing", width: 220, height: 200 },
  { src: "/images/ux-ui.svg", alt: "Automations", width: 220, height: 200 },
  { src: "/images/prototypes.svg", alt: "Lead Gen", width: 220, height: 200 },
  { src: "/images/user-research.svg", alt: "AI Strategy", width: 220, height: 200 },
  { src: "/images/webflow-sites.svg", alt: "Custom Agents", width: 220, height: 200 },
  { src: "/images/copy-writing.svg", alt: "Integrations", width: 220, height: 200 },
];

const GAP = 16;
const TOTAL_TRAIN_WIDTH = WAGONS.reduce((acc, w) => acc + w.width, 0) + GAP * (WAGONS.length - 1);

export default function TrainSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [trainX, setTrainX] = useState(1440);

  useEffect(() => {
    if (typeof window !== "undefined") setTrainX(window.innerWidth);

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / total);
      setTrainX(window.innerWidth - progress * (window.innerWidth + TOTAL_TRAIN_WIDTH));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ height: "400vh", position: "relative", background: "#f7f7ef" }}
    >
      {/* Single sticky viewport-height container */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Centred paragraph */}
        <p
          style={{
            fontSize: "clamp(20px, 3vw, 32px)",
            fontFamily: "var(--font-lora), Georgia, serif",
            color: "#252222",
            textAlign: "center",
            maxWidth: 700,
            margin: "0 auto 80px",
            padding: "0 24px",
            lineHeight: 1.6,
          }}
        >
          I&apos;ve built an unusually complete AI skill set from years of
          shipping automations, building AI products and helping businesses scale
          without adding headcount.
        </p>

        {/* Train strip */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 0,
            right: 0,
            height: 200,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: GAP,
              transform: `translateX(${trainX}px)`,
              willChange: "transform",
              height: "100%",
            }}
          >
            {WAGONS.map((wagon) => (
              <Image
                key={wagon.src}
                src={wagon.src}
                alt={wagon.alt}
                width={wagon.width}
                height={wagon.height}
                style={{ flexShrink: 0, display: "block" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
