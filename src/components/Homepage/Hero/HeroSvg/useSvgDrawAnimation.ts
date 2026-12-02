"use client";

import { RefObject } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface SvgDrawAnimationOptions {
  selector?: string;
  drawDuration?: number;
  drawStagger?: number;
  fillDuration?: number;
  fillStagger?: number;
  removeStroke?: boolean;
}

export function useSvgDrawAnimation(
  svgRef: RefObject<SVGSVGElement | null>,
  {
    selector = "path",
    drawDuration = 1,
    drawStagger = 0.04,
    fillDuration = 0.6,
    fillStagger = 0.015,
    removeStroke = true,
  }: SvgDrawAnimationOptions = {}
) {
  useGSAP(
    () => {
      const svg = svgRef.current;

      if (!svg) return;

      const paths = Array.from(
        svg.querySelectorAll<SVGPathElement>(selector)
      );

      if (!paths.length) return;

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          fillOpacity: 0,
          strokeDasharray: length,
          strokeDashoffset: length,
          strokeOpacity: 1,
          visibility: "visible",
        });
      });

      const timeline = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },
      });

      // Step 1: draw all SVG paths.
      timeline.to(paths, {
        strokeDashoffset: 0,
        duration: drawDuration,
        stagger: {
          each: drawStagger,
          from: "start",
        },
      });

      // Step 2: reveal the original path fills.
      timeline.to(
        paths,
        {
          fillOpacity: 1,
          duration: fillDuration,
          stagger: {
            each: fillStagger,
            from: "start",
          },
          ease: "power1.out",
        },
        "-=0.15"
      );

      // Step 3: optionally remove the line after filling.
      if (removeStroke) {
        timeline.to(
          paths,
          {
            strokeOpacity: 0,
            duration: 0.35,
            ease: "power1.out",
          },
          "-=0.25"
        );
      }

      return () => {
        timeline.kill();
      };
    },
    {
      scope: svgRef,
      dependencies: [
        selector,
        drawDuration,
        drawStagger,
        fillDuration,
        fillStagger,
        removeStroke,
      ],
    }
  );
}