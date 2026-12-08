"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import UiSvg  from "./HeroSvg/UiSvg";
import WebSvg from "./HeroSvg/WebSvg";
import { BrandSvg } from "./HeroSvg/BrandSvg";
import SocialSvg  from "./HeroSvg/SocialSvg";
import { SvgShatterOverlay } from "./SvgShatterOverlay";
import "./hero.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroStage {
  id: string;
  titleLines: string[];
  subtitle: string;
  statValue: string;
  statLabel: string;
  svgAriaLabel: string;
}

const STAGES: HeroStage[] = [
  {
    id: "uiux",
    titleLines: ["UI/UX", "Design"],
    subtitle:
      "Designing intuitive, human-centered interfaces that transform complex user flows into effortless digital journeys.",
    statValue: "3800+",
    statLabel: "Hours of UI/UX Design",
    svgAriaLabel: "UI/UX Design geometric wireframe illustration",
  },
  {
    id: "webapp",
    titleLines: ["Web & App", "Development"],
    subtitle:
      "Engineering fast, scalable, full-stack websites and mobile applications built with clean architecture and precision.",
    statValue: "5700+",
    statLabel: "Hours of Web & App Development",
    svgAriaLabel: "Web and App Development architectural wireframe illustration",
  },
  {
    id: "brand",
    titleLines: ["Brand", "Identity Design"],
    subtitle:
      "Crafting distinctive visual systems, logos, and brand languages that make ambitious companies impossible to forget.",
    statValue: "3300+",
    statLabel: "Hours of Brand Identity Design",
    svgAriaLabel: "Brand Identity Design concentric wave illustration",
  },
  {
    id: "social",
    titleLines: ["Social Media", "Management"],
    subtitle:
      "Building consistent content engines and creative campaigns that turn passive audiences into loyal brand advocates.",
    statValue: "2400+",
    statLabel: "Hours of Social Media Management",
    svgAriaLabel: "Social Media Management geometric mesh illustration",
  },
];

interface DiscWaveTextProps {
  lines: string[];
  stageKey: number;
}

function DiscWaveText({ lines, stageKey }: DiscWaveTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayedLines, setDisplayedLines] = useState<string[]>(lines);
  const [charWidths, setCharWidths] = useState<number[][]>([]);
  const prevStageKeyRef = useRef<number>(stageKey);
  const isFirstMount = useRef<boolean>(true);

  useEffect(() => {
    if (!containerRef.current) return;

    const measureWidths = () => {
      if (!containerRef.current) return;
      const computedStyle = window.getComputedStyle(containerRef.current);

      const ruler = document.createElement("span");
      ruler.style.fontFamily = computedStyle.fontFamily;
      ruler.style.fontSize = computedStyle.fontSize;
      ruler.style.fontWeight = computedStyle.fontWeight;
      ruler.style.letterSpacing = computedStyle.letterSpacing;
      ruler.style.position = "absolute";
      ruler.style.visibility = "hidden";
      ruler.style.whiteSpace = "pre";
      ruler.style.pointerEvents = "none";

      document.body.appendChild(ruler);

      const measured = displayedLines.map((line) =>
        Array.from(line).map((char) => {
          ruler.textContent = char === " " ? "\u00A0" : char;
          return ruler.getBoundingClientRect().width;
        })
      );

      document.body.removeChild(ruler);
      setCharWidths(measured);
    };

    measureWidths();

    const resizeObserver = new ResizeObserver(() => measureWidths());
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [displayedLines]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      prevStageKeyRef.current = stageKey;
      const slots = container.querySelectorAll<HTMLElement>(".hm-disc-slot");
      gsap.fromTo(
        slots,
        { opacity: 0, y: 26, rotation: 360, scale: 0.72 },
        {
          opacity: 1,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.03,
          ease: "back.out(1.4)",
        }
      );
      return;
    }

    if (prevStageKeyRef.current === stageKey) return;
    prevStageKeyRef.current = stageKey;

    const slots = container.querySelectorAll<HTMLElement>(".hm-disc-slot");
    const tl = gsap.timeline();

    tl.to(slots, {
      rotation: 720,
      scale: 0.55,
      opacity: 0,
      y: -14,
      duration: 0.34,
      stagger: 0.025,
      ease: "power2.in",
      onComplete: () => {
        setDisplayedLines(lines);
      },
    });
  }, [stageKey, lines]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || charWidths.length === 0) return;

    const slots = container.querySelectorAll<HTMLElement>(".hm-disc-slot");
    if (slots.length === 0) return;

    const firstSlotOpacity = parseFloat(window.getComputedStyle(slots[0]).opacity);
    if (firstSlotOpacity < 0.2) {
      gsap.fromTo(
        slots,
        {
          rotation: -720,
          scale: 0.55,
          opacity: 0,
          y: 16,
        },
        {
          rotation: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.52,
          stagger: 0.035,
          ease: "back.out(1.5)",
        }
      );
    }
  }, [displayedLines, charWidths]);

  return (
    <div
      ref={containerRef}
      className="hm-hero-title-disc-wrapper"
      aria-label={lines.join(" ")}
    >
      {displayedLines.map((line, lineIdx) => (
        <div key={lineIdx} className="hm-hero-title-line" aria-hidden="true">
          {Array.from(line).map((char, charIdx) => {
            const w = charWidths[lineIdx]?.[charIdx];
            const isSpace = char === " ";
            return (
              <span
                key={`${lineIdx}-${charIdx}`}
                className="hm-disc-slot"
                style={{
                  width: w ? `${w}px` : "auto",
                }}
              >
                <span className="hm-disc-char">
                  {isSpace ? "\u00A0" : char}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

interface StageIllustrationProps {
  stageIndex: number;
  onAnimationComplete?: () => void;
}

function StageIllustration({
  stageIndex,
  onAnimationComplete,
}: StageIllustrationProps) {
  switch (stageIndex) {
    case 0:
      return (
        <UiSvg
          className="hm-stage-svg"
          onAnimationComplete={onAnimationComplete}
        />
      );
    case 1:
      return (
        <WebSvg
          className="hm-stage-svg"
          onAnimationComplete={onAnimationComplete}
        />
      );
    case 2:
      return (
        <BrandSvg
          className="hm-stage-svg"
          onAnimationComplete={onAnimationComplete}
        />
      );
    case 3:
    default:
      return (
        <SocialSvg
          className="hm-stage-svg"
          onAnimationComplete={onAnimationComplete}
        />
      );
  }
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyInnerRef = useRef<HTMLDivElement>(null);
  const svgWrapperRef = useRef<HTMLDivElement>(null);
  const subBlockRef = useRef<HTMLDivElement>(null);

  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);
  const [displayedSvgIndex, setDisplayedSvgIndex] = useState<number>(0);
  const [isSvgAnimComplete, setIsSvgAnimComplete] = useState<boolean>(false);
  const activeStageRef = useRef<number>(0);

  const handleSvgAnimationComplete = useCallback(() => {
    setIsSvgAnimComplete(true);
  }, []);

  useEffect(() => {
    if (displayedSvgIndex === activeStageIndex) return;

    // Immediately lock shatter interaction when transitioning to a new SVG stage
    setIsSvgAnimComplete(false);

    const wrapper = svgWrapperRef.current;
    const artboard = wrapper?.closest<HTMLElement>(".hm-3d-model-artboard");

    if (!artboard) {
      setDisplayedSvgIndex(activeStageIndex);
      return;
    }

    gsap.killTweensOf(artboard);

    gsap.to(artboard, {
      opacity: 0,
      scale: 0.86,
      rotation: 6,
      filter: "blur(6px)",
      duration: 0.28,
      ease: "power2.in",
      onComplete: () => {
        setDisplayedSvgIndex(activeStageIndex);
        gsap.fromTo(
          artboard,
          { opacity: 0, scale: 0.86, rotation: -6, filter: "blur(6px)" },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            filter: "blur(0px)",
            duration: 0.65,
            ease: "power3.out",
          }
        );
      },
    });
  }, [activeStageIndex, displayedSvgIndex]);

  useEffect(() => {
    if (!subBlockRef.current) return;
    gsap.fromTo(
      subBlockRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.55, delay: 0.22, ease: "power2.out" }
    );
  }, [activeStageIndex]);

  useGSAP(
    () => {
      if (!sectionRef.current || !stickyInnerRef.current) return;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=300%",
        pin: stickyInnerRef.current,
        pinSpacing: true,
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          let nextIdx = 0;
          if (p >= 0.75) {
            nextIdx = 3;
          } else if (p >= 0.5) {
            nextIdx = 2;
          } else if (p >= 0.25) {
            nextIdx = 1;
          } else {
            nextIdx = 0;
          }

          if (nextIdx !== activeStageRef.current) {
            activeStageRef.current = nextIdx;
            setActiveStageIndex(nextIdx);
          }
        },
      });
    },
    { scope: sectionRef }
  );

  const currentStage = STAGES[activeStageIndex] || STAGES[0];
  const currentSvgStage = STAGES[displayedSvgIndex] || STAGES[0];

  return (
    <section
      id="first-section"
      ref={sectionRef}
      className="hm-hero-section"
    >
      <div ref={stickyInnerRef} className="hm-hero-sticky-inner">
        {/* Full-screen shatter canvas active ONLY after the current SVG finishes drawing */}
        <SvgShatterOverlay
          containerRef={stickyInnerRef}
          svgWrapperRef={svgWrapperRef}
          enabled={isSvgAnimComplete}
          stageKey={displayedSvgIndex}
        />

        <div className="hm-hero-stage">
          <div className="hm-hero-container">
            <div className="hm-hero-layout">
              <div className="hm-hero-left-col">
                <h1 className="hm-hero-heading">
                  <DiscWaveText
                    lines={currentStage.titleLines}
                    stageKey={activeStageIndex}
                  />
                </h1>

                <div ref={subBlockRef} className="hm-hero-sub-block">
                  <p className="hm-hero-subtitle">{currentStage.subtitle}</p>

                  <div className="hm-hero-stat">
                    <span className="hm-hero-stat-num">
                      {currentStage.statValue}
                    </span>
                    <span className="hm-hero-stat-label">
                      {currentStage.statLabel}
                    </span>
                  </div>
                </div>
              </div>

              <div className="hm-hero-right-col">
                <div
                  className="hm-3d-model-box"
                  role="img"
                  aria-label={currentSvgStage.svgAriaLabel}
                >
                  <div className="hm-3d-model-artboard">
                    <div ref={svgWrapperRef} className="hm-hero-svg-stage">
                      <StageIllustration
                        key={displayedSvgIndex}
                        stageIndex={displayedSvgIndex}
                        onAnimationComplete={handleSvgAnimationComplete}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hm-hero-brand-intro">
              <h2 className="hm-hero-brand-copy">
                RarePixels is a creative design and technology studio that
                transforms ambitious ideas into high-impact{" "}
                <strong className="font-bold text-[#040E36]">UI/UX</strong>,{" "}
                <strong className="font-bold text-[#040E36]">
                  websites, applications
                </strong>
                , and{" "}
                <strong className="font-bold text-[#040E36]">
                  brand identities
                </strong>{" "}
                that accelerate business growth.
              </h2>

              <Link
                href="/Contact"
                className="group relative inline-flex items-center gap-[9px] text-[13px] md:text-[14px] font-medium tracking-[0.01em] px-[20px] py-[10px] rounded-full bg-white text-[#111318] border border-black/10 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:bg-[#111318] hover:text-white hover:border-[#111318] hover:-translate-y-[2px] hover:shadow-[0_12px_24px_-6px_rgba(17,19,24,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] select-none"
              >
                <span className="inline-block w-[7px] h-[7px] rounded-full bg-[#ED0180]" />
                <span>Start Your Project</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}