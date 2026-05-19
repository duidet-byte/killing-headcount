"use client";

import dynamic from "next/dynamic";
import { useRef, useEffect, useState } from "react";
import type { LottieRefCurrentProps } from "lottie-react";
import trexData from "../../public/lottie/t-rex-05.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lottieRef = useRef<LottieRefCurrentProps | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / sectionHeight);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Drive Lottie frame from scroll progress
  useEffect(() => {
    if (!lottieRef.current) return;
    const totalFrames = lottieRef.current.getDuration(true) ?? 120;
    const currentFrame = scrollProgress * totalFrames;
    lottieRef.current.goToAndStop(currentFrame, true);
  }, [scrollProgress]);

  // Background colour interpolation
  let bg: string;
  if (scrollProgress < 0.5) {
    const t = scrollProgress * 2;
    const r = Math.round(lerp(247, 192, t));
    const g = Math.round(lerp(247, 192, t));
    const b = Math.round(lerp(239, 186, t));
    bg = `rgb(${r},${g},${b})`;
  } else {
    const t = (scrollProgress - 0.5) * 2;
    const r = Math.round(lerp(192, 37, t));
    const g = Math.round(lerp(192, 34, t));
    const b = Math.round(lerp(186, 34, t));
    bg = `rgb(${r},${g},${b})`;
  }

  const textColor = scrollProgress > 0.7 ? "#f7f7ef" : "#252222";
  const headcountOpacity = clamp(1 - (scrollProgress - 0.4) / 0.3, 0, 1);
  const bloodOpacity = clamp((scrollProgress - 0.4) / 0.2, 0, 1);
  // T-Rex enters from right: at progress=0 it is 60% off-screen right, at progress=1 it is fully in
  const trexTranslateX = Math.max(0, (1 - scrollProgress) * 60);

  return (
    <section
      ref={sectionRef}
      style={{ height: "300vh", position: "relative" }}
    >
      {/* Sticky inner container */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          backgroundColor: bg,
          color: textColor,
          transition: "color 0.1s ease",
        }}
      >
        {/* Line 1: "Killing" */}
        <h1
          style={{
            position: "absolute",
            left: "10%",
            top: "35%",
            fontFamily: "'Lora', serif",
            fontSize: "clamp(48px, 8vw, 110px)",
            fontWeight: 400,
            color: textColor,
            margin: 0,
            lineHeight: 1,
            zIndex: 2,
            transition: "color 0.1s ease",
            userSelect: "none",
          }}
        >
          Killing
        </h1>

        {/* Line 2: "Headcount." — fades out as T-Rex eats it */}
        <h1
          style={{
            position: "absolute",
            left: "10%",
            top: "55%",
            fontFamily: "'Lora', serif",
            fontSize: "clamp(48px, 8vw, 110px)",
            fontWeight: 400,
            color: textColor,
            margin: 0,
            lineHeight: 1,
            zIndex: 2,
            opacity: headcountOpacity,
            transition: "color 0.1s ease",
            userSelect: "none",
          }}
        >
          Headcount.
        </h1>

        {/* Blood splatter SVG */}
        <svg
          viewBox="0 0 200 100"
          style={{
            position: "absolute",
            left: "30%",
            top: "60%",
            width: 120,
            opacity: bloodOpacity,
            zIndex: 2,
            pointerEvents: "none",
          }}
          aria-hidden="true"
        >
          <ellipse
            cx="40"
            cy="50"
            rx="30"
            ry="12"
            fill="#c0191b"
            transform="rotate(-30 40 50)"
          />
          <circle cx="80" cy="30" r="8" fill="#c0191b" />
          <circle cx="100" cy="60" r="5" fill="#c0191b" />
          <circle cx="60" cy="75" r="4" fill="#c0191b" />
          <ellipse
            cx="20"
            cy="65"
            rx="10"
            ry="4"
            fill="#c0191b"
            transform="rotate(20 20 65)"
          />
        </svg>

        {/* T-Rex Lottie */}
        <div
          style={{
            position: "absolute",
            right: "-20%",
            bottom: 0,
            width: "clamp(400px, 60vw, 800px)",
            transform: `translateX(${trexTranslateX}%)`,
            zIndex: 3,
          }}
        >
          <Lottie
            lottieRef={lottieRef}
            animationData={trexData}
            autoplay={false}
            loop={false}
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      </div>
    </section>
  );
}
