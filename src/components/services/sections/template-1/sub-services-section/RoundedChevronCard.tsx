"use client";

import React, { useEffect, useRef, useState } from "react";

interface RoundedChevronCardProps {
  variant: "notch-left" | "arrow-right";
  fill?: string;
  radius?: number;
  notchDepth?: number;
  className?: string;
  children: React.ReactNode;
}

type Pt = {
  x: number;
  y: number;
};

function buildRoundedPolygonPath(
  points: Pt[],
  radius: number
): string {
  const n = points.length;

  if (n < 3) return "";

  let d = "";

  for (let i = 0; i < n; i++) {
    const prev = points[(i - 1 + n) % n];
    const curr = points[i];
    const next = points[(i + 1) % n];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const len1 = Math.hypot(v1x, v1y);

    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y);

    const r = Math.min(
      radius,
      len1 * 0.45,
      len2 * 0.45
    );

    const startX =
      curr.x + (v1x / (len1 || 1)) * r;

    const startY =
      curr.y + (v1y / (len1 || 1)) * r;

    const endX =
      curr.x + (v2x / (len2 || 1)) * r;

    const endY =
      curr.y + (v2y / (len2 || 1)) * r;

    if (i === 0) {
      d += `M ${startX.toFixed(2)} ${startY.toFixed(2)} `;
    } else {
      d += `L ${startX.toFixed(2)} ${startY.toFixed(2)} `;
    }

    d += `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${endX.toFixed(2)} ${endY.toFixed(2)} `;
  }

  return `${d}Z`;
}

export const RoundedChevronCard = ({
  variant,
  fill = "#E7F3FF",
  radius = 18,
  notchDepth,
  className = "",
  children,
}: RoundedChevronCardProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const [size, setSize] = useState({
    width: 790,
    height: 336,
  });

  const [cssDepth, setCssDepth] = useState<number>(
    variant === "notch-left" ? 165 : 180
  );

  useEffect(() => {
    const el = ref.current;

    if (!el) return;

    const update = () => {
      // Measure layout size without CSS transform scaling.
      const width = el.offsetWidth;
      const height = el.offsetHeight;

      if (width > 0 && height > 0) {
        setSize((prev) => {
          if (
            prev.width === width &&
            prev.height === height
          ) {
            return prev;
          }

          return {
            width,
            height,
          };
        });
      }

      const styles = getComputedStyle(el);

      const varName =
        variant === "notch-left"
          ? "--notch"
          : "--tip";

      const parsed = parseFloat(
        styles.getPropertyValue(varName)
      );

      if (Number.isFinite(parsed) && parsed > 0) {
        setCssDepth((prev) =>
          prev === parsed ? prev : parsed
        );
      }
    };

    update();

    const ro = new ResizeObserver(update);

    ro.observe(el);

    // Also update CSS depth when media queries change.
    window.addEventListener("resize", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [variant]);

  const { width: w, height: h } = size;

  const activeDepth = notchDepth ?? cssDepth;

  const depth = Math.min(activeDepth, w * 0.28);

  const midY = h / 2;

  const points: Pt[] =
    variant === "notch-left"
      ? [
          { x: 0, y: 0 },
          { x: w, y: 0 },
          { x: w, y: h },
          { x: 0, y: h },
          { x: depth, y: midY },
        ]
      : [
          { x: 0, y: 0 },
          { x: w - depth, y: 0 },
          { x: w, y: midY },
          { x: w - depth, y: h },
          { x: 0, y: h },
        ];

  const pathData = buildRoundedPolygonPath(
    points,
    radius
  );

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
    >
      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d={pathData}
          fill={fill}
        />
      </svg>

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};