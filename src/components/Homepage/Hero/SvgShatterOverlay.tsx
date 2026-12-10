// "use client";

// import {
//   forwardRef,
//   useEffect,
//   useImperativeHandle,
//   useRef,
//   type RefObject,
// } from "react";

// export interface SvgShatterOverlayHandle {
//   isShattered: () => boolean;
//   forceReassemble: () => void;
// }

// interface SvgShatterOverlayProps {
//   containerRef: RefObject<HTMLDivElement | null>;
//   svgWrapperRef: RefObject<HTMLDivElement | null>;
//   enabled: boolean;
//   stageKey: number;
//   onReassembleComplete?: () => void;
// }

// interface Point2D {
//   x: number;
//   y: number;
// }

// interface Shard {
//   v0: Point2D;
//   v1: Point2D;
//   v2: Point2D;
//   uvCentroid: Point2D;
//   homeX: number;
//   homeY: number;
//   ox: number;
//   oy: number;
//   vx: number;
//   vy: number;
//   driftVx: number;
//   driftVy: number;
//   rotX: number;
//   rotY: number;
//   rotZ: number;
//   vRotX: number;
//   vRotY: number;
//   vRotZ: number;
//   phase: "idle" | "cracked" | "blasted" | "returning";
//   timer: number;
//   crackOffsetX: number;
//   crackOffsetY: number;
//   pendingBlast: {
//     vx: number;
//     vy: number;
//     vRotX: number;
//     vRotY: number;
//     vRotZ: number;
//   } | null;
// }

// const SHATTER_CONFIG = {
//   cellSize: 18,
//   jitter: 0.44,
//   blastScale: 1.0,
//   crackDuration: 0.09,
//   springStiffness: 11.0,
// };

// function pointNearTriangle(
//   px: number,
//   py: number,
//   a: Point2D,
//   b: Point2D,
//   d: Point2D,
//   padPx: number
// ): boolean {
//   const v0x = d.x - a.x;
//   const v0y = d.y - a.y;
//   const v1x = b.x - a.x;
//   const v1y = b.y - a.y;
//   const v2x = px - a.x;
//   const v2y = py - a.y;

//   const dot00 = v0x * v0x + v0y * v0y;
//   const dot01 = v0x * v1x + v0y * v1y;
//   const dot02 = v0x * v2x + v0y * v2y;
//   const dot11 = v1x * v1x + v1y * v1y;
//   const dot12 = v1x * v2x + v1y * v2y;

//   const denom = dot00 * dot11 - dot01 * dot01;
//   if (Math.abs(denom) < 1e-6) return false;

//   const invDenom = 1 / denom;
//   const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
//   const v = (dot00 * dot12 - dot01 * dot02) * invDenom;

//   const tol = padPx / Math.sqrt(Math.max(1, Math.abs(denom)));
//   return u >= -tol && v >= -tol && u + v <= 1 + tol;
// }

// function serializeCompletedSvg(
//   svgEl: SVGSVGElement,
//   width: number,
//   height: number
// ): string {
//   const clone = svgEl.cloneNode(true) as SVGSVGElement;

//   const existingViewBox = clone.getAttribute("viewBox");
//   if (!existingViewBox) {
//     const attrW = parseFloat(clone.getAttribute("width") || "") || width;
//     const attrH = parseFloat(clone.getAttribute("height") || "") || height;
//     clone.setAttribute("viewBox", `0 0 ${attrW} ${attrH}`);
//   }

//   const renderScale = 2;
//   clone.setAttribute("width", String(Math.round(width * renderScale)));
//   clone.setAttribute("height", String(Math.round(height * renderScale)));
//   clone.style.opacity = "1";
//   clone.style.visibility = "visible";

//   // Ensure completed path strokes/fills serialize cleanly without dash artifacts
//   const paths = clone.querySelectorAll<SVGGeometryElement>(
//     "path, circle, rect, line, polyline, polygon, ellipse"
//   );
//   paths.forEach((el) => {
//     el.style.strokeDasharray = "none";
//     el.style.strokeDashoffset = "0";
//     el.style.visibility = "visible";
//   });

//   const serialized = new XMLSerializer().serializeToString(clone);
//   const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
//   return URL.createObjectURL(blob);
// }

// export const SvgShatterOverlay = forwardRef<
//   SvgShatterOverlayHandle,
//   SvgShatterOverlayProps
// >(function SvgShatterOverlay(
//   { containerRef, svgWrapperRef, enabled, stageKey, onReassembleComplete },
//   ref
// ) {
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const onReassembleCompleteRef = useRef(onReassembleComplete);

//   useEffect(() => {
//     onReassembleCompleteRef.current = onReassembleComplete;
//   }, [onReassembleComplete]);

//   const runtimeControlRef = useRef<{
//     isShattered: () => boolean;
//     forceReassemble: () => void;
//   }>({
//     isShattered: () => false,
//     forceReassemble: () => {},
//   });

//   useImperativeHandle(
//     ref,
//     () => ({
//       isShattered: () => runtimeControlRef.current.isShattered(),
//       forceReassemble: () => runtimeControlRef.current.forceReassemble(),
//     }),
//     []
//   );

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const container = containerRef.current;
//     const svgWrapper = svgWrapperRef.current;
//     const svgEl = svgWrapper?.querySelector("svg") ?? null;

//     if (!canvas || !container) return;

//     const ctx = canvas.getContext("2d", { alpha: true });
//     if (!ctx) return;

//     // Reset DOM SVG visibility & clear canvas whenever locked or stage changes
//     if (svgEl) {
//       svgEl.style.opacity = "1";
//     }
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     runtimeControlRef.current = {
//       isShattered: () => false,
//       forceReassemble: () => {},
//     };

//     // Strictly do not initialize shatter physics until draw & entrance animations complete
//     if (!enabled || !svgEl) {
//       return;
//     }

//     let cancelled = false;
//     let rafId = 0;
//     let isLoopRunning = false;
//     let lastFrameTime = performance.now();
//     let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
//     let activeBlobUrl: string | null = null;

//     const maskCanvas = document.createElement("canvas");
//     const maskCtx = maskCanvas.getContext("2d");
//     if (!maskCtx) return;

//     const state = {
//       width: 0,
//       height: 0,
//       dpr: 1,
//       svgBounds: { x: 0, y: 0, w: 0, h: 0 },
//       shards: [] as Shard[],
//       isHoveringSvg: false,
//       domHidden: false,
//       forceReturning: false,
//       lockedForScroll: false,
//       pointer: {
//         x: -9999,
//         y: -9999,
//         vx: 0,
//         vy: 0,
//         active: false,
//         lastMoveTime: 0,
//       },
//     };

//     const setDomSvgHidden = (hidden: boolean) => {
//       if (state.domHidden === hidden) return;
//       state.domHidden = hidden;
//       svgEl.style.opacity = hidden ? "0" : "1";
//     };

//     const isPointInSvgArea = (x: number, y: number) => {
//       const sb = state.svgBounds;
//       return x >= sb.x && x <= sb.x + sb.w && y >= sb.y && y <= sb.y + sb.h;
//     };

//     const startLoop = () => {
//       if (isLoopRunning || cancelled) return;
//       isLoopRunning = true;
//       lastFrameTime = performance.now();
//       rafId = requestAnimationFrame(animate);
//     };

//     const shatterFullSvg = (
//       entryX: number,
//       entryY: number,
//       pointerVx: number,
//       pointerVy: number
//     ) => {
//       if (!state.shards.length || state.lockedForScroll) return;
//       state.forceReturning = false;
//       setDomSvgHidden(true);

//       const sb = state.svgBounds;
//       const svgCenterX = sb.x + sb.w * 0.5;
//       const svgCenterY = sb.y + sb.h * 0.5;
//       const screenDiag = Math.hypot(state.width, state.height);

//       const inheritVx = Math.max(-280, Math.min(280, pointerVx * 0.14));
//       const inheritVy = Math.max(-280, Math.min(280, pointerVy * 0.14));

//       for (let i = 0; i < state.shards.length; i++) {
//         const s = state.shards[i];
//         const curX = s.homeX + s.ox;
//         const curY = s.homeY + s.oy;

//         const fromCenterX = curX - svgCenterX;
//         const fromCenterY = curY - svgCenterY;
//         const centerLen = Math.hypot(fromCenterX, fromCenterY) || 1;

//         const fromEntryX = curX - entryX;
//         const fromEntryY = curY - entryY;
//         const entryLen = Math.hypot(fromEntryX, fromEntryY) || 1;

//         const dirX =
//           (fromCenterX / centerLen) * 0.65 + (fromEntryX / entryLen) * 0.35;
//         const dirY =
//           (fromCenterY / centerLen) * 0.65 + (fromEntryY / entryLen) * 0.35;

//         const spreadAngle = (Math.random() - 0.5) * 1.15;
//         const cosA = Math.cos(spreadAngle);
//         const sinA = Math.sin(spreadAngle);
//         const rotDirX = dirX * cosA - dirY * sinA;
//         const rotDirY = dirX * sinA + dirY * cosA;
//         const norm = Math.hypot(rotDirX, rotDirY) || 1;

//         const nx = rotDirX / norm;
//         const ny = rotDirY / norm;

//         const speed =
//           screenDiag *
//           (0.42 + Math.random() * 0.98) *
//           SHATTER_CONFIG.blastScale;

//         const driftAngle = Math.random() * Math.PI * 2;
//         const driftSpeed = 10 + Math.random() * 24;

//         s.phase = "cracked";
//         s.timer = 0;
//         s.crackOffsetX = nx * (1.5 + Math.random() * 2.0);
//         s.crackOffsetY = ny * (1.5 + Math.random() * 2.0);
//         s.driftVx = Math.cos(driftAngle) * driftSpeed;
//         s.driftVy = Math.sin(driftAngle) * driftSpeed;

//         s.pendingBlast = {
//           vx: nx * speed + inheritVx,
//           vy: ny * speed + inheritVy,
//           vRotX: (Math.random() * 2 - 1) * 11,
//           vRotY: (Math.random() * 2 - 1) * 11,
//           vRotZ: (Math.random() * 2 - 1) * 7,
//         };
//       }

//       startLoop();
//     };

//     const reassembleAll = (fastScrollReturn = false) => {
//       if (fastScrollReturn) {
//         state.forceReturning = true;
//         state.lockedForScroll = true;
//         state.isHoveringSvg = false;
//       }

//       let hasActiveShards = false;
//       for (let i = 0; i < state.shards.length; i++) {
//         const s = state.shards[i];
//         s.pendingBlast = null;
//         if (s.phase !== "idle") {
//           s.phase = "returning";
//           s.timer = 0;
//           hasActiveShards = true;
//         }
//       }

//       if (hasActiveShards) {
//         startLoop();
//       } else if (fastScrollReturn) {
//         state.forceReturning = false;
//         state.lockedForScroll = false;
//         setDomSvgHidden(false);
//         onReassembleCompleteRef.current?.();
//       }
//     };

//     runtimeControlRef.current = {
//       isShattered: () =>
//         state.domHidden || state.shards.some((s) => s.phase !== "idle"),
//       forceReassemble: () => {
//         reassembleAll(true);
//       },
//     };

//     const buildFractureMesh = () => {
//       if (cancelled) return;

//       const dpr = Math.min(window.devicePixelRatio || 1, 2);
//       const containerRect = container.getBoundingClientRect();
//       const svgRect = svgEl.getBoundingClientRect();

//       state.dpr = dpr;
//       state.width = containerRect.width;
//       state.height = containerRect.height;

//       canvas.width = Math.floor(state.width * dpr);
//       canvas.height = Math.floor(state.height * dpr);
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

//       const svgW = Math.max(40, svgRect.width);
//       const svgH = Math.max(40, svgRect.height);
//       const boxX = svgRect.left - containerRect.left;
//       const boxY = svgRect.top - containerRect.top;

//       state.svgBounds = { x: boxX, y: boxY, w: svgW, h: svgH };

//       if (activeBlobUrl) {
//         URL.revokeObjectURL(activeBlobUrl);
//         activeBlobUrl = null;
//       }

//       let blobUrl: string;
//       try {
//         blobUrl = serializeCompletedSvg(svgEl, svgW, svgH);
//         activeBlobUrl = blobUrl;
//       } catch {
//         return;
//       }

//       const img = new Image();
//       img.onload = () => {
//         if (activeBlobUrl === blobUrl) {
//           URL.revokeObjectURL(blobUrl);
//           activeBlobUrl = null;
//         }
//         if (cancelled) return;

//         const offW = Math.max(1, Math.floor(svgW * dpr));
//         const offH = Math.max(1, Math.floor(svgH * dpr));

//         maskCanvas.width = offW;
//         maskCanvas.height = offH;

//         maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
//         maskCtx.clearRect(0, 0, svgW, svgH);
//         maskCtx.drawImage(img, 0, 0, svgW, svgH);

//         const imgData = maskCtx.getImageData(0, 0, offW, offH).data;

//         const scaleFactor = Math.max(
//           0.75,
//           Math.min(1.25, Math.min(svgW, svgH) / 360)
//         );
//         const cell = SHATTER_CONFIG.cellSize * scaleFactor;
//         const jitter = cell * SHATTER_CONFIG.jitter;

//         const cols = Math.ceil(svgW / cell) + 1;
//         const rows = Math.ceil(svgH / cell) + 1;

//         const grid: Point2D[][] = [];
//         for (let r = 0; r <= rows; r++) {
//           const rowPts: Point2D[] = [];
//           for (let c = 0; c <= cols; c++) {
//             let px = c * cell;
//             let py = r * cell;
//             if (c > 0 && c < cols) {
//               px += (Math.random() * 2 - 1) * jitter;
//             }
//             if (r > 0 && r < rows) {
//               py += (Math.random() * 2 - 1) * jitter;
//             }
//             rowPts.push({ x: px, y: py });
//           }
//           grid.push(rowPts);
//         }

//         const triangleHasSvgPixels = (
//           p0: Point2D,
//           p1: Point2D,
//           p2: Point2D
//         ): boolean => {
//           const minX = Math.max(
//             0,
//             Math.floor(Math.min(p0.x, p1.x, p2.x) * dpr)
//           );
//           const maxX = Math.min(
//             offW - 1,
//             Math.ceil(Math.max(p0.x, p1.x, p2.x) * dpr)
//           );
//           const minY = Math.max(
//             0,
//             Math.floor(Math.min(p0.y, p1.y, p2.y) * dpr)
//           );
//           const maxY = Math.min(
//             offH - 1,
//             Math.ceil(Math.max(p0.y, p1.y, p2.y) * dpr)
//           );

//           const step = Math.max(1, Math.floor(dpr));
//           for (let y = minY; y <= maxY; y += step) {
//             const rowOffset = y * offW;
//             const cssY = y / dpr;
//             for (let x = minX; x <= maxX; x += step) {
//               if (imgData[(rowOffset + x) * 4 + 3] > 16) {
//                 const cssX = x / dpr;
//                 if (pointNearTriangle(cssX, cssY, p0, p1, p2, 1.15)) {
//                   return true;
//                 }
//               }
//             }
//           }
//           return false;
//         };

//         const shards: Shard[] = [];
//         for (let r = 0; r < rows; r++) {
//           for (let c = 0; c < cols; c++) {
//             const tl = grid[r][c];
//             const tr = grid[r][c + 1];
//             const bl = grid[r + 1][c];
//             const br = grid[r + 1][c + 1];

//             const splitDiag =
//               (r + c + (Math.random() > 0.5 ? 1 : 0)) % 2 === 0;
//             const tris: [Point2D, Point2D, Point2D][] = splitDiag
//               ? [
//                   [tl, tr, br],
//                   [tl, br, bl],
//                 ]
//               : [
//                   [tl, tr, bl],
//                   [tr, br, bl],
//                 ];

//             for (let t = 0; t < tris.length; t++) {
//               const [a, b, d] = tris[t];
//               if (!triangleHasSvgPixels(a, b, d)) continue;

//               const cx = (a.x + b.x + d.x) / 3;
//               const cy = (a.y + b.y + d.y) / 3;

//               shards.push({
//                 v0: { x: a.x - cx, y: a.y - cy },
//                 v1: { x: b.x - cx, y: b.y - cy },
//                 v2: { x: d.x - cx, y: d.y - cy },
//                 uvCentroid: { x: cx, y: cy },
//                 homeX: boxX + cx,
//                 homeY: boxY + cy,
//                 ox: 0,
//                 oy: 0,
//                 vx: 0,
//                 vy: 0,
//                 driftVx: 0,
//                 driftVy: 0,
//                 rotX: 0,
//                 rotY: 0,
//                 rotZ: 0,
//                 vRotX: 0,
//                 vRotY: 0,
//                 vRotZ: 0,
//                 phase: "idle",
//                 timer: 0,
//                 crackOffsetX: 0,
//                 crackOffsetY: 0,
//                 pendingBlast: null,
//               });
//             }
//           }
//         }

//         state.shards = shards;

//         // Keep the new SVG intact even if the cursor is stationary over it until the mouse moves again
//         state.isHoveringSvg = false;
//         setDomSvgHidden(false);
//       };

//       img.src = blobUrl;
//     };

//     const updatePhysics = (dt: number) => {
//       const margin = 26;
//       let anyActive = false;

//       for (let i = 0; i < state.shards.length; i++) {
//         const s = state.shards[i];
//         if (s.phase === "idle") continue;

//         anyActive = true;

//         if (s.phase === "cracked") {
//           s.timer += dt;
//           const ease = Math.min(
//             1,
//             s.timer / (SHATTER_CONFIG.crackDuration * 0.55)
//           );
//           s.ox += (s.crackOffsetX - s.ox) * Math.min(1, ease * 0.7);
//           s.oy += (s.crackOffsetY - s.oy) * Math.min(1, ease * 0.7);

//           if (s.timer >= SHATTER_CONFIG.crackDuration) {
//             if (
//               s.pendingBlast &&
//               state.isHoveringSvg &&
//               !state.lockedForScroll
//             ) {
//               s.phase = "blasted";
//               s.timer = 0;
//               s.vx = s.pendingBlast.vx;
//               s.vy = s.pendingBlast.vy;
//               s.vRotX = s.pendingBlast.vRotX;
//               s.vRotY = s.pendingBlast.vRotY;
//               s.vRotZ = s.pendingBlast.vRotZ;
//               s.pendingBlast = null;
//             } else {
//               s.phase = "returning";
//               s.timer = 0;
//             }
//           }
//         } else if (s.phase === "blasted") {
//           s.timer += dt;

//           const drag = Math.pow(0.055, dt);
//           s.vx = s.vx * drag + s.driftVx * (1 - drag);
//           s.vy = s.vy * drag + s.driftVy * (1 - drag);

//           const rotDrag = Math.pow(0.22, dt);
//           s.vRotX *= rotDrag;
//           s.vRotY *= rotDrag;
//           s.vRotZ *= rotDrag;
//           if (Math.abs(s.vRotX) < 0.8) {
//             s.vRotX += (s.vRotX >= 0 ? 1 : -1) * 0.4 * dt;
//           }
//           if (Math.abs(s.vRotY) < 0.8) {
//             s.vRotY += (s.vRotY >= 0 ? 1 : -1) * 0.4 * dt;
//           }

//           s.ox += s.vx * dt;
//           s.oy += s.vy * dt;
//           s.rotX += s.vRotX * dt;
//           s.rotY += s.vRotY * dt;
//           s.rotZ += s.vRotZ * dt;

//           const worldX = s.homeX + s.ox;
//           const worldY = s.homeY + s.oy;

//           if (worldX < margin) {
//             s.ox = margin - s.homeX;
//             s.vx = Math.abs(s.vx) * 0.55;
//             s.driftVx = Math.abs(s.driftVx);
//           } else if (worldX > state.width - margin) {
//             s.ox = state.width - margin - s.homeX;
//             s.vx = -Math.abs(s.vx) * 0.55;
//             s.driftVx = -Math.abs(s.driftVx);
//           }

//           if (worldY < margin) {
//             s.oy = margin - s.homeY;
//             s.vy = Math.abs(s.vy) * 0.55;
//             s.driftVy = Math.abs(s.driftVy);
//           } else if (worldY > state.height - margin) {
//             s.oy = state.height - margin - s.homeY;
//             s.vy = -Math.abs(s.vy) * 0.55;
//             s.driftVy = -Math.abs(s.driftVy);
//           }

//           if (!state.isHoveringSvg || state.forceReturning) {
//             s.phase = "returning";
//             s.timer = 0;
//           }
//         } else if (s.phase === "returning") {
//           s.timer += dt;

//           if (state.forceReturning) {
//             // Critically damped fast-return spring guaranteed to settle well within 1 second
//             const omega = 15.5;
//             const stiffness = omega * omega;
//             const damping = 2 * omega;

//             const ax = -stiffness * s.ox - damping * s.vx;
//             const ay = -stiffness * s.oy - damping * s.vy;

//             s.vx += ax * dt;
//             s.vy += ay * dt;
//             s.ox += s.vx * dt;
//             s.oy += s.vy * dt;

//             const rotEase = 1 - Math.pow(0.00001, dt);
//             s.rotX += (0 - s.rotX) * rotEase;
//             s.rotY += (0 - s.rotY) * rotEase;
//             s.rotZ += (0 - s.rotZ) * rotEase;
//             s.vRotX = 0;
//             s.vRotY = 0;
//             s.vRotZ = 0;

//             if (
//               s.timer >= 0.78 ||
//               (Math.abs(s.ox) < 0.15 &&
//                 Math.abs(s.oy) < 0.15 &&
//                 Math.abs(s.vx) < 2.0 &&
//                 Math.abs(s.vy) < 2.0 &&
//                 Math.abs(s.rotX) < 0.02 &&
//                 Math.abs(s.rotY) < 0.02 &&
//                 Math.abs(s.rotZ) < 0.02)
//             ) {
//               s.ox = 0;
//               s.oy = 0;
//               s.vx = 0;
//               s.vy = 0;
//               s.rotX = 0;
//               s.rotY = 0;
//               s.rotZ = 0;
//               s.phase = "idle";
//             }
//           } else {
//             const k = SHATTER_CONFIG.springStiffness;
//             const damp = Math.pow(0.0018, dt);

//             s.vx = (s.vx - s.ox * k * 9.5 * dt) * damp;
//             s.vy = (s.vy - s.oy * k * 9.5 * dt) * damp;

//             s.ox += s.vx * dt;
//             s.oy += s.vy * dt;

//             const rotEase = 1 - Math.pow(0.0012, dt);
//             s.rotX += (0 - s.rotX) * rotEase;
//             s.rotY += (0 - s.rotY) * rotEase;
//             s.rotZ += (0 - s.rotZ) * rotEase;
//             s.vRotX = 0;
//             s.vRotY = 0;
//             s.vRotZ = 0;

//             if (
//               Math.abs(s.ox) < 0.08 &&
//               Math.abs(s.oy) < 0.08 &&
//               Math.abs(s.vx) < 0.8 &&
//               Math.abs(s.vy) < 0.8 &&
//               Math.abs(s.rotX) < 0.015 &&
//               Math.abs(s.rotY) < 0.015 &&
//               Math.abs(s.rotZ) < 0.015
//             ) {
//               s.ox = 0;
//               s.oy = 0;
//               s.vx = 0;
//               s.vy = 0;
//               s.rotX = 0;
//               s.rotY = 0;
//               s.rotZ = 0;
//               s.phase = "idle";
//             }
//           }
//         }
//       }

//       // Restore crisp vector DOM SVG once all shards have reassembled
//       if (!anyActive && state.domHidden) {
//         const wasForcedScrollReturn = state.forceReturning;
//         state.forceReturning = false;
//         state.lockedForScroll = false;
//         setDomSvgHidden(false);

//         if (wasForcedScrollReturn) {
//           onReassembleCompleteRef.current?.();
//         }
//       }
//     };

//     const renderScene = () => {
//       const w = state.width;
//       const h = state.height;
//       const dpr = state.dpr;

//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//       ctx.clearRect(0, 0, w, h);

//       // While idle, the crisp DOM SVG is visible; only draw canvas when shattered/returning
//       if (!state.domHidden || !state.shards.length) return;

//       const sb = state.svgBounds;

//       for (let pass = 0; pass < 2; pass++) {
//         const drawMovingPass = pass === 1;

//         for (let i = 0; i < state.shards.length; i++) {
//           const s = state.shards[i];
//           const isMoving = s.phase !== "idle";
//           if (isMoving !== drawMovingPass) continue;

//           const worldX = s.homeX + s.ox;
//           const worldY = s.homeY + s.oy;

//           const cosX = Math.cos(s.rotX);
//           const cosY = Math.cos(s.rotY);
//           const absFacing = Math.abs(cosX * cosY);

//           ctx.save();
//           ctx.translate(worldX, worldY);

//           if (isMoving) {
//             ctx.rotate(s.rotZ);
//             const scaleX = Math.max(0.14, Math.abs(cosY));
//             const scaleY = Math.max(0.14, Math.abs(cosX));
//             ctx.scale(scaleX, scaleY);
//             // Subtle 3D foreshortening depth without altering original SVG colors
//             ctx.globalAlpha = 0.72 + 0.28 * absFacing;
//           }

//           ctx.beginPath();
//           if (!isMoving) {
//             ctx.moveTo(s.v0.x * 1.035, s.v0.y * 1.035);
//             ctx.lineTo(s.v1.x * 1.035, s.v1.y * 1.035);
//             ctx.lineTo(s.v2.x * 1.035, s.v2.y * 1.035);
//           } else {
//             ctx.moveTo(s.v0.x, s.v0.y);
//             ctx.lineTo(s.v1.x, s.v1.y);
//             ctx.lineTo(s.v2.x, s.v2.y);
//           }
//           ctx.closePath();
//           ctx.clip();

//           ctx.drawImage(
//             maskCanvas,
//             0,
//             0,
//             maskCanvas.width,
//             maskCanvas.height,
//             -s.uvCentroid.x,
//             -s.uvCentroid.y,
//             sb.w,
//             sb.h
//           );

//           ctx.restore();
//         }
//       }
//     };

//     const handlePointerUpdate = (clientX: number, clientY: number) => {
//       const rect = container.getBoundingClientRect();
//       const x = clientX - rect.left;
//       const y = clientY - rect.top;

//       const now = performance.now();
//       if (state.pointer.active) {
//         const dt = Math.max(
//           0.008,
//           (now - (state.pointer.lastMoveTime || now)) / 1000
//         );
//         state.pointer.vx = (x - state.pointer.x) / dt;
//         state.pointer.vy = (y - state.pointer.y) / dt;
//       } else {
//         state.pointer.vx = 0;
//         state.pointer.vy = 0;
//         state.pointer.active = true;
//       }

//       state.pointer.x = x;
//       state.pointer.y = y;
//       state.pointer.lastMoveTime = now;

//       if (state.lockedForScroll) return;

//       const nowInside = isPointInSvgArea(x, y);

//       if (nowInside && !state.isHoveringSvg) {
//         state.isHoveringSvg = true;
//         shatterFullSvg(x, y, state.pointer.vx, state.pointer.vy);
//       } else if (!nowInside && state.isHoveringSvg) {
//         state.isHoveringSvg = false;
//         reassembleAll(false);
//       }
//     };

//     const onPointerMove = (e: PointerEvent) => {
//       handlePointerUpdate(e.clientX, e.clientY);
//     };

//     const onPointerDown = (e: PointerEvent) => {
//       state.pointer.active = false;
//       handlePointerUpdate(e.clientX, e.clientY);
//     };

//     const onPointerUp = (e: PointerEvent) => {
//       if (e.pointerType === "touch" && state.isHoveringSvg) {
//         state.isHoveringSvg = false;
//         state.pointer.active = false;
//         reassembleAll(false);
//       }
//     };

//     const onPointerCancel = () => {
//       if (state.isHoveringSvg) {
//         state.isHoveringSvg = false;
//         reassembleAll(false);
//       }
//       state.pointer.active = false;
//     };

//     const onWindowLeave = () => {
//       state.pointer.active = false;
//       if (state.isHoveringSvg) {
//         state.isHoveringSvg = false;
//         reassembleAll(false);
//       }
//     };

//     const onResize = () => {
//       if (resizeTimeout) clearTimeout(resizeTimeout);
//       resizeTimeout = setTimeout(() => {
//         buildFractureMesh();
//       }, 80);
//     };

//     buildFractureMesh();

//     const animate = (now: number) => {
//       if (cancelled) return;
//       const rawDt = (now - lastFrameTime) / 1000;
//       lastFrameTime = now;
//       const dt = Math.min(0.033, Math.max(0.001, rawDt));

//       updatePhysics(dt);
//       renderScene();

//       if (state.domHidden || state.shards.some((s) => s.phase !== "idle")) {
//         rafId = requestAnimationFrame(animate);
//       } else {
//         isLoopRunning = false;
//       }
//     };

//     window.addEventListener("pointermove", onPointerMove, { passive: true });
//     window.addEventListener("pointerdown", onPointerDown, { passive: true });
//     window.addEventListener("pointerup", onPointerUp, { passive: true });
//     window.addEventListener("pointercancel", onPointerCancel);
//     document.addEventListener("mouseleave", onWindowLeave);
//     window.addEventListener("resize", onResize);

//     return () => {
//       cancelled = true;
//       isLoopRunning = false;
//       cancelAnimationFrame(rafId);
//       if (resizeTimeout) clearTimeout(resizeTimeout);
//       if (activeBlobUrl) {
//         URL.revokeObjectURL(activeBlobUrl);
//         activeBlobUrl = null;
//       }

//       window.removeEventListener("pointermove", onPointerMove);
//       window.removeEventListener("pointerdown", onPointerDown);
//       window.removeEventListener("pointerup", onPointerUp);
//       window.removeEventListener("pointercancel", onPointerCancel);
//       document.removeEventListener("mouseleave", onWindowLeave);
//       window.removeEventListener("resize", onResize);

//       svgEl.style.opacity = "1";
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
//     };
//   }, [containerRef, svgWrapperRef, enabled, stageKey]);

//   return (
//     <canvas
//       ref={canvasRef}
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 z-[1000] h-full w-full"
//     />
//   );
// });












































































"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type RefObject,
} from "react";

export interface SvgShatterOverlayHandle {
  isShattered: () => boolean;
  forceReassemble: () => void;
}

interface SvgShatterOverlayProps {
  containerRef: RefObject<HTMLDivElement | null>;
  svgWrapperRef: RefObject<HTMLDivElement | null>;
  enabled: boolean;
  stageKey: number;
  onReassembleComplete?: () => void;
}

interface Point2D {
  x: number;
  y: number;
}

interface Shard {
  v0: Point2D;
  v1: Point2D;
  v2: Point2D;
  uvCentroid: Point2D;
  homeX: number;
  homeY: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  driftVx: number;
  driftVy: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotX: number;
  vRotY: number;
  vRotZ: number;
  phase: "idle" | "cracked" | "blasted" | "returning";
  timer: number;
  crackOffsetX: number;
  crackOffsetY: number;
  pendingBlast: {
    vx: number;
    vy: number;
    vRotX: number;
    vRotY: number;
    vRotZ: number;
  } | null;
}

const SHATTER_CONFIG = {
  cellSize: 18,
  jitter: 0.44,
  blastScale: 1.0,
  crackDuration: 0.09,
  springStiffness: 11.0,
};

function pointNearTriangle(
  px: number,
  py: number,
  a: Point2D,
  b: Point2D,
  d: Point2D,
  padPx: number
): boolean {
  const v0x = d.x - a.x;
  const v0y = d.y - a.y;
  const v1x = b.x - a.x;
  const v1y = b.y - a.y;
  const v2x = px - a.x;
  const v2y = py - a.y;

  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;

  const denom = dot00 * dot11 - dot01 * dot01;
  if (Math.abs(denom) < 1e-6) return false;

  const invDenom = 1 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;

  const tol = padPx / Math.sqrt(Math.max(1, Math.abs(denom)));
  return u >= -tol && v >= -tol && u + v <= 1 + tol;
}

function serializeCompletedSvg(
  svgEl: SVGSVGElement,
  width: number,
  height: number
): string {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;

  const existingViewBox = clone.getAttribute("viewBox");
  if (!existingViewBox) {
    const attrW = parseFloat(clone.getAttribute("width") || "") || width;
    const attrH = parseFloat(clone.getAttribute("height") || "") || height;
    clone.setAttribute("viewBox", `0 0 ${attrW} ${attrH}`);
  }

  const renderScale = 2;
  clone.setAttribute("width", String(Math.round(width * renderScale)));
  clone.setAttribute("height", String(Math.round(height * renderScale)));
  clone.style.opacity = "1";
  clone.style.visibility = "visible";

  // Ensure completed path strokes/fills serialize cleanly without dash artifacts
  const paths = clone.querySelectorAll<SVGGeometryElement>(
    "path, circle, rect, line, polyline, polygon, ellipse"
  );
  paths.forEach((el) => {
    el.style.strokeDasharray = "none";
    el.style.strokeDashoffset = "0";
    el.style.visibility = "visible";
  });

  const serialized = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
  return URL.createObjectURL(blob);
}

export const SvgShatterOverlay = forwardRef<
  SvgShatterOverlayHandle,
  SvgShatterOverlayProps
>(function SvgShatterOverlay(
  { containerRef, svgWrapperRef, enabled, stageKey, onReassembleComplete },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onReassembleCompleteRef = useRef(onReassembleComplete);

  useEffect(() => {
    onReassembleCompleteRef.current = onReassembleComplete;
  }, [onReassembleComplete]);

  const runtimeControlRef = useRef<{
    isShattered: () => boolean;
    forceReassemble: () => void;
  }>({
    isShattered: () => false,
    forceReassemble: () => {},
  });

  useImperativeHandle(
    ref,
    () => ({
      isShattered: () => runtimeControlRef.current.isShattered(),
      forceReassemble: () => runtimeControlRef.current.forceReassemble(),
    }),
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const svgWrapper = svgWrapperRef.current;
    const svgEl = svgWrapper?.querySelector("svg") ?? null;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Reset DOM SVG visibility & clear canvas whenever paused, locked, or stage changes
    if (svgEl) {
      svgEl.style.opacity = "1";
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    runtimeControlRef.current = {
      isShattered: () => false,
      forceReassemble: () => {},
    };

    // Do not initialize shatter physics when paused (< 1000px) or before draw/entrance animations finish
    if (!enabled || !svgEl) {
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let isLoopRunning = false;
    let lastFrameTime = performance.now();
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    let activeBlobUrl: string | null = null;

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");
    if (!maskCtx) return;

    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      svgBounds: { x: 0, y: 0, w: 0, h: 0 },
      shards: [] as Shard[],
      isHoveringSvg: false,
      domHidden: false,
      forceReturning: false,
      lockedForScroll: false,
      pointer: {
        x: -9999,
        y: -9999,
        vx: 0,
        vy: 0,
        active: false,
        lastMoveTime: 0,
      },
    };

    const setDomSvgHidden = (hidden: boolean) => {
      if (state.domHidden === hidden) return;
      state.domHidden = hidden;
      svgEl.style.opacity = hidden ? "0" : "1";
    };

    const isPointInSvgArea = (x: number, y: number) => {
      const sb = state.svgBounds;
      return x >= sb.x && x <= sb.x + sb.w && y >= sb.y && y <= sb.y + sb.h;
    };

    const startLoop = () => {
      if (isLoopRunning || cancelled) return;
      isLoopRunning = true;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(animate);
    };

    const shatterFullSvg = (
      entryX: number,
      entryY: number,
      pointerVx: number,
      pointerVy: number
    ) => {
      if (!state.shards.length || state.lockedForScroll) return;
      state.forceReturning = false;
      setDomSvgHidden(true);

      const sb = state.svgBounds;
      const svgCenterX = sb.x + sb.w * 0.5;
      const svgCenterY = sb.y + sb.h * 0.5;
      const screenDiag = Math.hypot(state.width, state.height);

      const inheritVx = Math.max(-280, Math.min(280, pointerVx * 0.14));
      const inheritVy = Math.max(-280, Math.min(280, pointerVy * 0.14));

      for (let i = 0; i < state.shards.length; i++) {
        const s = state.shards[i];
        const curX = s.homeX + s.ox;
        const curY = s.homeY + s.oy;

        const fromCenterX = curX - svgCenterX;
        const fromCenterY = curY - svgCenterY;
        const centerLen = Math.hypot(fromCenterX, fromCenterY) || 1;

        const fromEntryX = curX - entryX;
        const fromEntryY = curY - entryY;
        const entryLen = Math.hypot(fromEntryX, fromEntryY) || 1;

        const dirX =
          (fromCenterX / centerLen) * 0.65 + (fromEntryX / entryLen) * 0.35;
        const dirY =
          (fromCenterY / centerLen) * 0.65 + (fromEntryY / entryLen) * 0.35;

        const spreadAngle = (Math.random() - 0.5) * 1.15;
        const cosA = Math.cos(spreadAngle);
        const sinA = Math.sin(spreadAngle);
        const rotDirX = dirX * cosA - dirY * sinA;
        const rotDirY = dirX * sinA + dirY * cosA;
        const norm = Math.hypot(rotDirX, rotDirY) || 1;

        const nx = rotDirX / norm;
        const ny = rotDirY / norm;

        const speed =
          screenDiag *
          (0.42 + Math.random() * 0.98) *
          SHATTER_CONFIG.blastScale;

        const driftAngle = Math.random() * Math.PI * 2;
        const driftSpeed = 10 + Math.random() * 24;

        s.phase = "cracked";
        s.timer = 0;
        s.crackOffsetX = nx * (1.5 + Math.random() * 2.0);
        s.crackOffsetY = ny * (1.5 + Math.random() * 2.0);
        s.driftVx = Math.cos(driftAngle) * driftSpeed;
        s.driftVy = Math.sin(driftAngle) * driftSpeed;

        s.pendingBlast = {
          vx: nx * speed + inheritVx,
          vy: ny * speed + inheritVy,
          vRotX: (Math.random() * 2 - 1) * 11,
          vRotY: (Math.random() * 2 - 1) * 11,
          vRotZ: (Math.random() * 2 - 1) * 7,
        };
      }

      startLoop();
    };

    const reassembleAll = (fastScrollReturn = false) => {
      if (fastScrollReturn) {
        state.forceReturning = true;
        state.lockedForScroll = true;
        state.isHoveringSvg = false;
      }

      let hasActiveShards = false;
      for (let i = 0; i < state.shards.length; i++) {
        const s = state.shards[i];
        s.pendingBlast = null;
        if (s.phase !== "idle") {
          s.phase = "returning";
          s.timer = 0;
          hasActiveShards = true;
        }
      }

      if (hasActiveShards) {
        startLoop();
      } else if (fastScrollReturn) {
        state.forceReturning = false;
        state.lockedForScroll = false;
        setDomSvgHidden(false);
        onReassembleCompleteRef.current?.();
      }
    };

    runtimeControlRef.current = {
      isShattered: () =>
        state.domHidden || state.shards.some((s) => s.phase !== "idle"),
      forceReassemble: () => {
        reassembleAll(true);
      },
    };

    const buildFractureMesh = () => {
      if (cancelled) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const containerRect = container.getBoundingClientRect();
      const svgRect = svgEl.getBoundingClientRect();

      state.dpr = dpr;
      state.width = containerRect.width;
      state.height = containerRect.height;

      canvas.width = Math.floor(state.width * dpr);
      canvas.height = Math.floor(state.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const svgW = Math.max(40, svgRect.width);
      const svgH = Math.max(40, svgRect.height);
      const boxX = svgRect.left - containerRect.left;
      const boxY = svgRect.top - containerRect.top;

      state.svgBounds = { x: boxX, y: boxY, w: svgW, h: svgH };

      if (activeBlobUrl) {
        URL.revokeObjectURL(activeBlobUrl);
        activeBlobUrl = null;
      }

      let blobUrl: string;
      try {
        blobUrl = serializeCompletedSvg(svgEl, svgW, svgH);
        activeBlobUrl = blobUrl;
      } catch {
        return;
      }

      const img = new Image();
      img.onload = () => {
        if (activeBlobUrl === blobUrl) {
          URL.revokeObjectURL(blobUrl);
          activeBlobUrl = null;
        }
        if (cancelled) return;

        const offW = Math.max(1, Math.floor(svgW * dpr));
        const offH = Math.max(1, Math.floor(svgH * dpr));

        maskCanvas.width = offW;
        maskCanvas.height = offH;

        maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        maskCtx.clearRect(0, 0, svgW, svgH);
        maskCtx.drawImage(img, 0, 0, svgW, svgH);

        const imgData = maskCtx.getImageData(0, 0, offW, offH).data;

        const scaleFactor = Math.max(
          0.75,
          Math.min(1.25, Math.min(svgW, svgH) / 360)
        );
        const cell = SHATTER_CONFIG.cellSize * scaleFactor;
        const jitter = cell * SHATTER_CONFIG.jitter;

        const cols = Math.ceil(svgW / cell) + 1;
        const rows = Math.ceil(svgH / cell) + 1;

        const grid: Point2D[][] = [];
        for (let r = 0; r <= rows; r++) {
          const rowPts: Point2D[] = [];
          for (let c = 0; c <= cols; c++) {
            let px = c * cell;
            let py = r * cell;
            if (c > 0 && c < cols) {
              px += (Math.random() * 2 - 1) * jitter;
            }
            if (r > 0 && r < rows) {
              py += (Math.random() * 2 - 1) * jitter;
            }
            rowPts.push({ x: px, y: py });
          }
          grid.push(rowPts);
        }

        const triangleHasSvgPixels = (
          p0: Point2D,
          p1: Point2D,
          p2: Point2D
        ): boolean => {
          const minX = Math.max(
            0,
            Math.floor(Math.min(p0.x, p1.x, p2.x) * dpr)
          );
          const maxX = Math.min(
            offW - 1,
            Math.ceil(Math.max(p0.x, p1.x, p2.x) * dpr)
          );
          const minY = Math.max(
            0,
            Math.floor(Math.min(p0.y, p1.y, p2.y) * dpr)
          );
          const maxY = Math.min(
            offH - 1,
            Math.ceil(Math.max(p0.y, p1.y, p2.y) * dpr)
          );

          const step = Math.max(1, Math.floor(dpr));
          for (let y = minY; y <= maxY; y += step) {
            const rowOffset = y * offW;
            const cssY = y / dpr;
            for (let x = minX; x <= maxX; x += step) {
              if (imgData[(rowOffset + x) * 4 + 3] > 16) {
                const cssX = x / dpr;
                if (pointNearTriangle(cssX, cssY, p0, p1, p2, 1.15)) {
                  return true;
                }
              }
            }
          }
          return false;
        };

        const shards: Shard[] = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const tl = grid[r][c];
            const tr = grid[r][c + 1];
            const bl = grid[r + 1][c];
            const br = grid[r + 1][c + 1];

            const splitDiag =
              (r + c + (Math.random() > 0.5 ? 1 : 0)) % 2 === 0;
            const tris: [Point2D, Point2D, Point2D][] = splitDiag
              ? [
                  [tl, tr, br],
                  [tl, br, bl],
                ]
              : [
                  [tl, tr, bl],
                  [tr, br, bl],
                ];

            for (let t = 0; t < tris.length; t++) {
              const [a, b, d] = tris[t];
              if (!triangleHasSvgPixels(a, b, d)) continue;

              const cx = (a.x + b.x + d.x) / 3;
              const cy = (a.y + b.y + d.y) / 3;

              shards.push({
                v0: { x: a.x - cx, y: a.y - cy },
                v1: { x: b.x - cx, y: b.y - cy },
                v2: { x: d.x - cx, y: d.y - cy },
                uvCentroid: { x: cx, y: cy },
                homeX: boxX + cx,
                homeY: boxY + cy,
                ox: 0,
                oy: 0,
                vx: 0,
                vy: 0,
                driftVx: 0,
                driftVy: 0,
                rotX: 0,
                rotY: 0,
                rotZ: 0,
                vRotX: 0,
                vRotY: 0,
                vRotZ: 0,
                phase: "idle",
                timer: 0,
                crackOffsetX: 0,
                crackOffsetY: 0,
                pendingBlast: null,
              });
            }
          }
        }

        state.shards = shards;

        // Keep the new SVG intact even if the cursor is stationary over it until the mouse moves again
        state.isHoveringSvg = false;
        setDomSvgHidden(false);
      };

      img.src = blobUrl;
    };

    const updatePhysics = (dt: number) => {
      const margin = 26;
      let anyActive = false;

      for (let i = 0; i < state.shards.length; i++) {
        const s = state.shards[i];
        if (s.phase === "idle") continue;

        anyActive = true;

        if (s.phase === "cracked") {
          s.timer += dt;
          const ease = Math.min(
            1,
            s.timer / (SHATTER_CONFIG.crackDuration * 0.55)
          );
          s.ox += (s.crackOffsetX - s.ox) * Math.min(1, ease * 0.7);
          s.oy += (s.crackOffsetY - s.oy) * Math.min(1, ease * 0.7);

          if (s.timer >= SHATTER_CONFIG.crackDuration) {
            if (
              s.pendingBlast &&
              state.isHoveringSvg &&
              !state.lockedForScroll
            ) {
              s.phase = "blasted";
              s.timer = 0;
              s.vx = s.pendingBlast.vx;
              s.vy = s.pendingBlast.vy;
              s.vRotX = s.pendingBlast.vRotX;
              s.vRotY = s.pendingBlast.vRotY;
              s.vRotZ = s.pendingBlast.vRotZ;
              s.pendingBlast = null;
            } else {
              s.phase = "returning";
              s.timer = 0;
            }
          }
        } else if (s.phase === "blasted") {
          s.timer += dt;

          const drag = Math.pow(0.055, dt);
          s.vx = s.vx * drag + s.driftVx * (1 - drag);
          s.vy = s.vy * drag + s.driftVy * (1 - drag);

          const rotDrag = Math.pow(0.22, dt);
          s.vRotX *= rotDrag;
          s.vRotY *= rotDrag;
          s.vRotZ *= rotDrag;
          if (Math.abs(s.vRotX) < 0.8) {
            s.vRotX += (s.vRotX >= 0 ? 1 : -1) * 0.4 * dt;
          }
          if (Math.abs(s.vRotY) < 0.8) {
            s.vRotY += (s.vRotY >= 0 ? 1 : -1) * 0.4 * dt;
          }

          s.ox += s.vx * dt;
          s.oy += s.vy * dt;
          s.rotX += s.vRotX * dt;
          s.rotY += s.vRotY * dt;
          s.rotZ += s.vRotZ * dt;

          const worldX = s.homeX + s.ox;
          const worldY = s.homeY + s.oy;

          if (worldX < margin) {
            s.ox = margin - s.homeX;
            s.vx = Math.abs(s.vx) * 0.55;
            s.driftVx = Math.abs(s.driftVx);
          } else if (worldX > state.width - margin) {
            s.ox = state.width - margin - s.homeX;
            s.vx = -Math.abs(s.vx) * 0.55;
            s.driftVx = -Math.abs(s.driftVx);
          }

          if (worldY < margin) {
            s.oy = margin - s.homeY;
            s.vy = Math.abs(s.vy) * 0.55;
            s.driftVy = Math.abs(s.driftVy);
          } else if (worldY > state.height - margin) {
            s.oy = state.height - margin - s.homeY;
            s.vy = -Math.abs(s.vy) * 0.55;
            s.driftVy = -Math.abs(s.driftVy);
          }

          if (!state.isHoveringSvg || state.forceReturning) {
            s.phase = "returning";
            s.timer = 0;
          }
        } else if (s.phase === "returning") {
          s.timer += dt;

          if (state.forceReturning) {
            // Critically damped fast-return spring guaranteed to settle well within 1 second
            const omega = 15.5;
            const stiffness = omega * omega;
            const damping = 2 * omega;

            const ax = -stiffness * s.ox - damping * s.vx;
            const ay = -stiffness * s.oy - damping * s.vy;

            s.vx += ax * dt;
            s.vy += ay * dt;
            s.ox += s.vx * dt;
            s.oy += s.vy * dt;

            const rotEase = 1 - Math.pow(0.00001, dt);
            s.rotX += (0 - s.rotX) * rotEase;
            s.rotY += (0 - s.rotY) * rotEase;
            s.rotZ += (0 - s.rotZ) * rotEase;
            s.vRotX = 0;
            s.vRotY = 0;
            s.vRotZ = 0;

            if (
              s.timer >= 0.78 ||
              (Math.abs(s.ox) < 0.15 &&
                Math.abs(s.oy) < 0.15 &&
                Math.abs(s.vx) < 2.0 &&
                Math.abs(s.vy) < 2.0 &&
                Math.abs(s.rotX) < 0.02 &&
                Math.abs(s.rotY) < 0.02 &&
                Math.abs(s.rotZ) < 0.02)
            ) {
              s.ox = 0;
              s.oy = 0;
              s.vx = 0;
              s.vy = 0;
              s.rotX = 0;
              s.rotY = 0;
              s.rotZ = 0;
              s.phase = "idle";
            }
          } else {
            const k = SHATTER_CONFIG.springStiffness;
            const damp = Math.pow(0.0018, dt);

            s.vx = (s.vx - s.ox * k * 9.5 * dt) * damp;
            s.vy = (s.vy - s.oy * k * 9.5 * dt) * damp;

            s.ox += s.vx * dt;
            s.oy += s.vy * dt;

            const rotEase = 1 - Math.pow(0.0012, dt);
            s.rotX += (0 - s.rotX) * rotEase;
            s.rotY += (0 - s.rotY) * rotEase;
            s.rotZ += (0 - s.rotZ) * rotEase;
            s.vRotX = 0;
            s.vRotY = 0;
            s.vRotZ = 0;

            if (
              Math.abs(s.ox) < 0.08 &&
              Math.abs(s.oy) < 0.08 &&
              Math.abs(s.vx) < 0.8 &&
              Math.abs(s.vy) < 0.8 &&
              Math.abs(s.rotX) < 0.015 &&
              Math.abs(s.rotY) < 0.015 &&
              Math.abs(s.rotZ) < 0.015
            ) {
              s.ox = 0;
              s.oy = 0;
              s.vx = 0;
              s.vy = 0;
              s.rotX = 0;
              s.rotY = 0;
              s.rotZ = 0;
              s.phase = "idle";
            }
          }
        }
      }

      // Restore crisp vector DOM SVG once all shards have reassembled
      if (!anyActive && state.domHidden) {
        const wasForcedScrollReturn = state.forceReturning;
        state.forceReturning = false;
        state.lockedForScroll = false;
        setDomSvgHidden(false);

        if (wasForcedScrollReturn) {
          onReassembleCompleteRef.current?.();
        }
      }
    };

    const renderScene = () => {
      const w = state.width;
      const h = state.height;
      const dpr = state.dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // While idle, the crisp DOM SVG is visible; only draw canvas when shattered/returning
      if (!state.domHidden || !state.shards.length) return;

      const sb = state.svgBounds;

      for (let pass = 0; pass < 2; pass++) {
        const drawMovingPass = pass === 1;

        for (let i = 0; i < state.shards.length; i++) {
          const s = state.shards[i];
          const isMoving = s.phase !== "idle";
          if (isMoving !== drawMovingPass) continue;

          const worldX = s.homeX + s.ox;
          const worldY = s.homeY + s.oy;

          const cosX = Math.cos(s.rotX);
          const cosY = Math.cos(s.rotY);
          const absFacing = Math.abs(cosX * cosY);

          ctx.save();
          ctx.translate(worldX, worldY);

          if (isMoving) {
            ctx.rotate(s.rotZ);
            const scaleX = Math.max(0.14, Math.abs(cosY));
            const scaleY = Math.max(0.14, Math.abs(cosX));
            ctx.scale(scaleX, scaleY);
            // Subtle 3D foreshortening depth without altering original SVG colors
            ctx.globalAlpha = 0.72 + 0.28 * absFacing;
          }

          ctx.beginPath();
          if (!isMoving) {
            ctx.moveTo(s.v0.x * 1.035, s.v0.y * 1.035);
            ctx.lineTo(s.v1.x * 1.035, s.v1.y * 1.035);
            ctx.lineTo(s.v2.x * 1.035, s.v2.y * 1.035);
          } else {
            ctx.moveTo(s.v0.x, s.v0.y);
            ctx.lineTo(s.v1.x, s.v1.y);
            ctx.lineTo(s.v2.x, s.v2.y);
          }
          ctx.closePath();
          ctx.clip();

          ctx.drawImage(
            maskCanvas,
            0,
            0,
            maskCanvas.width,
            maskCanvas.height,
            -s.uvCentroid.x,
            -s.uvCentroid.y,
            sb.w,
            sb.h
          );

          ctx.restore();
        }
      }
    };

    const handlePointerUpdate = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const now = performance.now();
      if (state.pointer.active) {
        const dt = Math.max(
          0.008,
          (now - (state.pointer.lastMoveTime || now)) / 1000
        );
        state.pointer.vx = (x - state.pointer.x) / dt;
        state.pointer.vy = (y - state.pointer.y) / dt;
      } else {
        state.pointer.vx = 0;
        state.pointer.vy = 0;
        state.pointer.active = true;
      }

      state.pointer.x = x;
      state.pointer.y = y;
      state.pointer.lastMoveTime = now;

      if (state.lockedForScroll) return;

      const nowInside = isPointInSvgArea(x, y);

      if (nowInside && !state.isHoveringSvg) {
        state.isHoveringSvg = true;
        shatterFullSvg(x, y, state.pointer.vx, state.pointer.vy);
      } else if (!nowInside && state.isHoveringSvg) {
        state.isHoveringSvg = false;
        reassembleAll(false);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      handlePointerUpdate(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      state.pointer.active = false;
      handlePointerUpdate(e.clientX, e.clientY);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch" && state.isHoveringSvg) {
        state.isHoveringSvg = false;
        state.pointer.active = false;
        reassembleAll(false);
      }
    };

    const onPointerCancel = () => {
      if (state.isHoveringSvg) {
        state.isHoveringSvg = false;
        reassembleAll(false);
      }
      state.pointer.active = false;
    };

    const onWindowLeave = () => {
      state.pointer.active = false;
      if (state.isHoveringSvg) {
        state.isHoveringSvg = false;
        reassembleAll(false);
      }
    };

    const onResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        buildFractureMesh();
      }, 80);
    };

    buildFractureMesh();

    const animate = (now: number) => {
      if (cancelled) return;
      const rawDt = (now - lastFrameTime) / 1000;
      lastFrameTime = now;
      const dt = Math.min(0.033, Math.max(0.001, rawDt));

      updatePhysics(dt);
      renderScene();

      if (state.domHidden || state.shards.some((s) => s.phase !== "idle")) {
        rafId = requestAnimationFrame(animate);
      } else {
        isLoopRunning = false;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerCancel);
    document.addEventListener("mouseleave", onWindowLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      isLoopRunning = false;
      cancelAnimationFrame(rafId);
      if (resizeTimeout) clearTimeout(resizeTimeout);
      if (activeBlobUrl) {
        URL.revokeObjectURL(activeBlobUrl);
        activeBlobUrl = null;
      }

      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("mouseleave", onWindowLeave);
      window.removeEventListener("resize", onResize);

      svgEl.style.opacity = "1";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [containerRef, svgWrapperRef, enabled, stageKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1000] h-full w-full"
    />
  );
});