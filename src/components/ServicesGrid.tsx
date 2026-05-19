"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import dynamic from "next/dynamic";
import type { LottieRef } from "lottie-react";
import bicepData from "../../public/lottie/bicep-icon.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const SERVICES = [
  "AI Operating Systems — custom automation stacks that run your business on autopilot.",
  "Content Marketing Automation — AI pipelines that write, schedule and distribute content at scale.",
  "Workflow Integrations — connect your tools so data flows without manual intervention.",
  "Lead Generation Systems — automated pipelines that find, qualify and nurture prospects.",
  "AI Strategy & Consulting — figure out exactly where AI will give you the highest ROI.",
  "Custom AI Agents — build bespoke agents that handle repetitive tasks your team hates.",
];

const sectionStyle: CSSProperties = {
  backgroundColor: "#f7f7ef",
  padding: "120px 40px",
};

const headingStyle: CSSProperties = {
  fontFamily: "var(--font-lora), Georgia, serif",
  fontSize: "clamp(48px, 6vw, 77px)",
  color: "#252222",
  textAlign: "center",
  marginBottom: "80px",
  fontWeight: 400,
  margin: "0 auto 80px",
};

const gridWrapStyle: CSSProperties = {
  maxWidth: "960px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  columnGap: "80px",
  rowGap: "120px",
};

const cardStyle: CSSProperties = {
  textAlign: "center",
};

const iconWrapStyle: CSSProperties = {
  width: "80px",
  height: "80px",
  margin: "0 auto 20px",
};

const cardTextStyle: CSSProperties = {
  fontFamily: "var(--font-lora), Georgia, serif",
  fontSize: "clamp(16px, 2vw, 20px)",
  color: "#252222",
  lineHeight: 1.5,
  margin: 0,
  fontWeight: 400,
};

function ServiceCard({ text }: { text: string }) {
  const lottieRef = useRef<LottieRef["current"]>(null) as LottieRef;

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => {
        lottieRef.current?.play();
      }}
      onMouseLeave={() => {
        lottieRef.current?.stop();
      }}
    >
      <div style={iconWrapStyle}>
        <Lottie
          lottieRef={lottieRef}
          animationData={bicepData}
          loop={false}
          autoplay={false}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
      <p style={cardTextStyle}>{text}</p>
    </div>
  );
}

export function ServicesGrid() {
  return (
    <section id="work" style={sectionStyle}>
      <h2 style={headingStyle}>Things I Build</h2>
      <div style={gridWrapStyle}>
        {SERVICES.map((text) => (
          <ServiceCard key={text} text={text} />
        ))}
      </div>
    </section>
  );
}
