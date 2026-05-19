import type { CSSProperties } from "react";

const sectionStyle: CSSProperties = {
  backgroundColor: "#252222",
  padding: "200px 40px",
};

const innerStyle: CSSProperties = {
  maxWidth: "900px",
  margin: "0 auto",
  textAlign: "center",
};

const headingStyle: CSSProperties = {
  fontFamily: "var(--font-lora), Georgia, serif",
  fontSize: "clamp(20px, 3vw, 32px)",
  color: "#f7f7ef",
  lineHeight: 1.6,
  margin: 0,
  fontWeight: 400,
};

const subStyle: CSSProperties = {
  fontFamily: "var(--font-lora), Georgia, serif",
  fontSize: "clamp(16px, 2vw, 20px)",
  color: "#606060",
  lineHeight: 1.6,
  margin: "48px 0 0",
  fontWeight: 400,
};

export function AboutSection() {
  return (
    <section id="about" style={sectionStyle}>
      <div style={innerStyle}>
        <p style={headingStyle}>
          Hello, I&apos;m Alex. I build AI operating systems and content
          marketing automations that let businesses scale their output &mdash;
          without scaling their headcount.
          <br />
          <br />
          From my base online I work with founders, marketers and operators who
          are tired of hiring their way to growth.
        </p>
        <p style={subStyle}>
          I&apos;ve built automations that replaced entire departments. I ship AI
          systems that work while you sleep.
        </p>
      </div>
    </section>
  );
}
