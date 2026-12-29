// "use client"

// import { useRef } from "react"
// import Image from "next/image"
// import gsap from "gsap"
// import { ScrollTrigger } from "gsap/ScrollTrigger"
// import { useGSAP } from "@gsap/react"
// import "./clientele.css"

// gsap.registerPlugin(ScrollTrigger)

// interface ClientLogoItem { name: string; width: number; height: number; borderClass: string }
// interface LogoCardProps { item: ClientLogoItem; nodeId: string; }
// interface Point { x: number; y: number; }
// interface CornerInfo { radius: number; neighbors: string[]; }
// interface GridEdge { key: string; a: string; b: string; adjacentNodeIds: string[]; length: number; }
// interface GridGraph { vertices: Record<string, Point>; adjacency: Record<string, string[]>; edges: Record<string, GridEdge>; corners: Record<string, CornerInfo>; strokeWidth: number; cardWidth: number; }
// type CurvePiece = | { kind: "straight"; length: number; p0: Point; p1: Point; } | { kind: "arc"; length: number; center: Point; radius: number; uStart: Point; uEnd: Point; alphaStart: number; alphaEnd: number; }
// interface QueueSegment { edgeKey: string; from: string; to: string; adjacentNodeIds: string[]; startS: number; endS: number; pxLength: number; pieces: CurvePiece[]; }

// const BASE_PATH = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/clientele"
// const CARD_BASE_CLASS = "w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card"

// // Tuning knobs
// const SNAKE_LENGTH_EDGES = 1.3
// const SPEED_FACTOR = 0.95 // cardWidths traveled per second
// const RECENT_EDGE_MEMORY = 5
// const LEAVE_DEBOUNCE = 0.06
// const MOBILE_QUERY = "(max-width: 639px)"

// // 5 stacked SVG layers producing a smooth #ed0180 fade (25% tail -> 100% solid head)
// // Per-layer alphas compensate for cumulative stacking: 1 - Π(1 - a_i)
// const SNAKE_LAYERS = [
//     { from: 0.0, opacity: 0.25 },
//     { from: 0.18, opacity: 0.27 },
//     { from: 0.35, opacity: 0.42 },
//     { from: 0.5, opacity: 0.56 },
//     { from: 0.65, opacity: 1.0 },
// ] as const

// const DESKTOP_ROWS: ClientLogoItem[][] = [
//     [
//         { name: "djk", width: 190, height: 56, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
//         { name: "vnc", width: 111, height: 130, borderClass: "border-b-0 rounded-tr-[20px]" },
//     ],
//     [
//         { name: "achordix", width: 108, height: 110, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
//         { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0 border-r-0" },
//         { name: "blupeak", width: 133, height: 125, borderClass: "border-b-0 border-r-0" },
//         { name: "achordix", width: 108, height: 110, borderClass: "border-b-0" },
//     ],
//     [
//         { name: "mugoray", width: 188, height: 121, borderClass: "border-r-0 rounded-tl-[20px]" },
//         { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
//         { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
//         { name: "seereen", width: 224, height: 36, borderClass: "border-r-0" },
//         { name: "steamovap", width: 250, height: 89, borderClass: "" },
//     ],
//     [
//         { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0 rounded-bl-[20px]" },
//         { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0 border-r-0" },
//         { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 border-r-0" },
//         { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
//         { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[20px]" },
//     ],
// ]

// const MOBILE_ROWS: ClientLogoItem[][] = [
//     [
//         { name: "djk", width: 190, height: 56, borderClass: "border-b-0 rounded-tl-[10px] rounded-tr-[10px]" },
//     ],
//     [
//         { name: "vnc", width: 111, height: 130, borderClass: "border-r-0 border-b-0 rounded-tl-[10px]" },
//         { name: "vnc", width: 111, height: 130, borderClass: "border-r-0 border-b-0" },
//         { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0" },
//     ],
//     [
//         { name: "blupeak", width: 133, height: 125, borderClass: "border-r-0 border-b-0" },
//         { name: "achordix", width: 108, height: 110, borderClass: "border-r-0 border-b-0" },
//         { name: "mugoray", width: 188, height: 121, borderClass: "border-b-0" },
//     ],
//     [
//         { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
//         { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
//         { name: "seereen", width: 224, height: 36, borderClass: "" },
//     ],
//     [
//         { name: "steamovap", width: 250, height: 89, borderClass: "border-t-0 border-r-0" },
//         { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0" },
//         { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0" },
//     ],
//     [
//         { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 rounded-bl-[10px] border-r-0" },
//         { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
//         { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[10px]" },
//     ],
// ]

// const vKey = (r: number, c: number) => `${r},${c}`
// const makeEdgeKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)

// const avg = (nums: number[]) => nums.reduce((sum, n) => sum + n, 0) / nums.length

// const unitVec = (dx: number, dy: number): Point => {
//     const len = Math.hypot(dx, dy) || 1
//     return { x: dx / len, y: dy / len }
// }

// const pickRandom = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)]

// // Build a planar border-line graph directly from rendered card rects and CSS borders
// const buildGridGraphFromDOM = (wrapper: HTMLElement, rows: ClientLogoItem[][]): GridGraph | null => {
//     const wrapperRect = wrapper.getBoundingClientRect()
//     if (wrapperRect.width === 0 || wrapperRect.height === 0) return null

//     const numRows = rows.length
//     const maxCols = Math.max(...rows.map((r) => r.length))

//     const rowYSamples: number[][] = Array.from({ length: numRows + 1 }, () => [])
//     const colXSamples: number[][] = Array.from({ length: maxCols + 1 }, () => [])
//     const vertexRadiiSamples: Record<string, number[]> = {}
//     const widths: number[] = []
//     let strokeWidth = 2

//     const registerRadius = (key: string, radiusPx: number) => {
//         if (!vertexRadiiSamples[key]) vertexRadiiSamples[key] = []
//         vertexRadiiSamples[key].push(radiusPx)
//     }

//     const edges: Record<string, GridEdge> = {}
//     const adjacencySet: Record<string, Set<string>> = {}

//     const addEdge = (a: string, b: string, nodeId: string) => {
//         const key = makeEdgeKey(a, b)
//         if (!edges[key]) {
//             edges[key] = { key, a, b, adjacentNodeIds: [], length: 0 }
//         }
//         if (!edges[key].adjacentNodeIds.includes(nodeId)) {
//             edges[key].adjacentNodeIds.push(nodeId)
//         }
//         if (!adjacencySet[a]) adjacencySet[a] = new Set()
//         if (!adjacencySet[b]) adjacencySet[b] = new Set()
//         adjacencySet[a].add(b)
//         adjacencySet[b].add(a)
//     }

//     rows.forEach((row, rowIndex) => {
//         const startCol = maxCols - row.length
//         row.forEach((_, colIndex) => {
//             const col = startCol + colIndex
//             const nodeId = `${rowIndex}-${colIndex}`
//             const el = wrapper.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`)
//             if (!el) return

//             const rect = el.getBoundingClientRect()
//             const cs = window.getComputedStyle(el)
//             const bt = parseFloat(cs.borderTopWidth) || 0
//             const br = parseFloat(cs.borderRightWidth) || 0
//             const bb = parseFloat(cs.borderBottomWidth) || 0
//             const bl = parseFloat(cs.borderLeftWidth) || 0

//             const maxB = Math.max(bt, br, bb, bl)
//             if (maxB > 0) strokeWidth = maxB
//             widths.push(rect.width)

//             if (bt > 0) rowYSamples[rowIndex].push(rect.top - wrapperRect.top + bt / 2)
//             if (bb > 0) rowYSamples[rowIndex + 1].push(rect.bottom - wrapperRect.top - bb / 2)
//             if (bl > 0) colXSamples[col].push(rect.left - wrapperRect.left + bl / 2)
//             if (br > 0) colXSamples[col + 1].push(rect.right - wrapperRect.left - br / 2)

//             const tl = vKey(rowIndex, col)
//             const tr = vKey(rowIndex, col + 1)
//             const blV = vKey(rowIndex + 1, col)
//             const brV = vKey(rowIndex + 1, col + 1)

//             registerRadius(tl, parseFloat(cs.borderTopLeftRadius) || 0)
//             registerRadius(tr, parseFloat(cs.borderTopRightRadius) || 0)
//             registerRadius(blV, parseFloat(cs.borderBottomLeftRadius) || 0)
//             registerRadius(brV, parseFloat(cs.borderBottomRightRadius) || 0)

//             addEdge(tl, tr, nodeId)
//             addEdge(blV, brV, nodeId)
//             addEdge(tl, blV, nodeId)
//             addEdge(tr, brV, nodeId)
//         })
//     })

//     const colX = colXSamples.map((samples) => (samples.length ? avg(samples) : 0))
//     const rowY = rowYSamples.map((samples) => (samples.length ? avg(samples) : 0))

//     const vertices: Record<string, Point> = {}
//     for (let r = 0; r <= numRows; r++) {
//         for (let c = 0; c <= maxCols; c++) {
//             const key = vKey(r, c)
//             if (adjacencySet[key]) {
//                 vertices[key] = { x: colX[c], y: rowY[r] }
//             }
//         }
//     }

//     const adjacency: Record<string, string[]> = {}
//     Object.entries(adjacencySet).forEach(([key, set]) => {
//         adjacency[key] = Array.from(set)
//     })

//     Object.values(edges).forEach((edge) => {
//         const pa = vertices[edge.a]
//         const pb = vertices[edge.b]
//         edge.length = Math.hypot(pb.x - pa.x, pb.y - pa.y)
//     })

//     // Only exposed outer degree-2 corners with a CSS border-radius curve around the vertex
//     const corners: Record<string, CornerInfo> = {}
//     Object.entries(adjacency).forEach(([key, neighbors]) => {
//         if (neighbors.length !== 2) return
//         const radii = vertexRadiiSamples[key]
//         if (!radii || radii.length !== 1) return
//         const centerRadius = Math.max(0, radii[0] - strokeWidth / 2)
//         if (centerRadius > 0.5) {
//             corners[key] = { radius: centerRadius, neighbors }
//         }
//     })

//     return { vertices, adjacency, edges, corners, strokeWidth, cardWidth: widths.length ? avg(widths) : 200, }
// }

//     // Build exact geometric pieces (straight line + optional rounded corner half-arcs) for a directed edge
//     const buildQueueSegment = ( graph: GridGraph, from: string, to: string, startS: number ): QueueSegment => {
//         const edgeKey = makeEdgeKey(from, to)
//         const edge = graph.edges[edgeKey]
//         const pA = graph.vertices[from]
//         const pB = graph.vertices[to]
//         const rawLen = Math.hypot(pB.x - pA.x, pB.y - pA.y)
//         const dir = unitVec(pB.x - pA.x, pB.y - pA.y)

//         const pieces: CurvePiece[] = []

//         let rStart = 0
//         const startCorner = graph.corners[from]
//         if (startCorner) {
//             const other = startCorner.neighbors.find((n) => n !== to)
//             if (other) {
//                 const pOther = graph.vertices[other]
//                 const otherLen = Math.hypot(pA.x - pOther.x, pA.y - pOther.y)
//                 rStart = Math.min(startCorner.radius, rawLen * 0.45, otherLen * 0.45)

//                 const uIn = unitVec(pA.x - pOther.x, pA.y - pOther.y)
//                 const center: Point = {
//                     x: pA.x - uIn.x * rStart + dir.x * rStart,
//                     y: pA.y - uIn.y * rStart + dir.y * rStart,
//                 }
//                 pieces.push({
//                     kind: "arc",
//                     length: 0.25 * Math.PI * rStart,
//                     center,
//                     radius: rStart,
//                     uStart: { x: -dir.x, y: -dir.y },
//                     uEnd: uIn,
//                     alphaStart: 0.5,
//                     alphaEnd: 1.0,
//                 })
//             }
//         }

//         let rEnd = 0
//         let endCornerArc: CurvePiece | null = null
//         const endCorner = graph.corners[to]
//         if (endCorner) {
//             const other = endCorner.neighbors.find((n) => n !== from)
//             if (other) {
//                 const pOther = graph.vertices[other]
//                 const otherLen = Math.hypot(pOther.x - pB.x, pOther.y - pB.y)
//                 rEnd = Math.min(endCorner.radius, rawLen * 0.45, otherLen * 0.45)

//                 const uOut = unitVec(pOther.x - pB.x, pOther.y - pB.y)
//                 const center: Point = {
//                     x: pB.x - dir.x * rEnd + uOut.x * rEnd,
//                     y: pB.y - dir.y * rEnd + uOut.y * rEnd,
//                 }
//                 endCornerArc = {
//                     kind: "arc",
//                     length: 0.25 * Math.PI * rEnd,
//                     center,
//                     radius: rEnd,
//                     uStart: { x: -uOut.x, y: -uOut.y },
//                     uEnd: dir,
//                     alphaStart: 0.0,
//                     alphaEnd: 0.5,
//                 }
//             }
//         }

//         const straightStart: Point = { x: pA.x + dir.x * rStart, y: pA.y + dir.y * rStart }
//         const straightEnd: Point = { x: pB.x - dir.x * rEnd, y: pB.y - dir.y * rEnd }
//         const straightLen = Math.max(0, rawLen - rStart - rEnd)
//         if (straightLen > 0.01) {
//             pieces.push({
//                 kind: "straight",
//                 length: straightLen,
//                 p0: straightStart,
//                 p1: straightEnd,
//             })
//         }

//         if (endCornerArc) {
//             pieces.push(endCornerArc)
//         }

//         const pxLength = pieces.reduce((sum, p) => sum + p.length, 0) || 1

//         return {
//             edgeKey,
//             from,
//             to,
//             adjacentNodeIds: edge.adjacentNodeIds,
//             startS,
//             endS: startS + 1,
//             pxLength,
//             pieces,
//         }
//     }

//     const evalArcPoint = (piece: Extract<CurvePiece, { kind: "arc" }>, alpha: number): Point => {
//         const theta = alpha * (Math.PI / 2)
//         const cosT = Math.cos(theta)
//         const sinT = Math.sin(theta)
//         return {
//             x: piece.center.x + (piece.uStart.x * cosT + piece.uEnd.x * sinT) * piece.radius,
//             y: piece.center.y + (piece.uStart.y * cosT + piece.uEnd.y * sinT) * piece.radius,
//         }
//     }

//     const buildSubPathD = (queue: QueueSegment[], sStart: number, sEnd: number): string => {
//         if (sEnd <= sStart) return ""

//         const commands: string[] = []
//         let lastX = Number.NaN
//         let lastY = Number.NaN

//         const emitPoint = (pt: Point) => {
//             if (Number.isNaN(lastX)) {
//                 commands.push(`M${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
//                 lastX = pt.x
//                 lastY = pt.y
//                 return
//             }
//             if (Math.hypot(pt.x - lastX, pt.y - lastY) >= 0.08) {
//                 commands.push(`L${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
//                 lastX = pt.x
//                 lastY = pt.y
//             }
//         }

//         for (let i = 0; i < queue.length; i++) {
//             const seg = queue[i]
//             const segStart = Math.max(sStart, seg.startS)
//             const segEnd = Math.min(sEnd, seg.endS)
//             if (segEnd <= segStart) continue

//             const d0 = (segStart - seg.startS) * seg.pxLength
//             const d1 = (segEnd - seg.startS) * seg.pxLength

//             let cursor = 0
//             for (let j = 0; j < seg.pieces.length; j++) {
//                 const piece = seg.pieces[j]
//                 const pStart = cursor
//                 const pEnd = cursor + piece.length
//                 cursor = pEnd

//                 const o0 = Math.max(d0, pStart)
//                 const o1 = Math.min(d1, pEnd)
//                 if (o1 <= o0 || piece.length <= 0.001) continue

//                 const u0 = (o0 - pStart) / piece.length
//                 const u1 = (o1 - pStart) / piece.length

//                 if (piece.kind === "straight") {
//                     emitPoint({
//                         x: piece.p0.x + (piece.p1.x - piece.p0.x) * u0,
//                         y: piece.p0.y + (piece.p1.y - piece.p0.y) * u0,
//                     })
//                     emitPoint({
//                         x: piece.p0.x + (piece.p1.x - piece.p0.x) * u1,
//                         y: piece.p0.y + (piece.p1.y - piece.p0.y) * u1,
//                     })
//                 } else {
//                     const a0 = piece.alphaStart + (piece.alphaEnd - piece.alphaStart) * u0
//                     const a1 = piece.alphaStart + (piece.alphaEnd - piece.alphaStart) * u1
//                     const steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) * 10))
//                     for (let step = 0; step <= steps; step++) {
//                         const alpha = a0 + (a1 - a0) * (step / steps)
//                         emitPoint(evalArcPoint(piece, alpha))
//                     }
//                 }
//             }
//         }

//         return commands.join(" ")
//     }

//     const SnakeOverlay = ({ svgRef, }: { svgRef: React.RefObject<SVGSVGElement | null> }) => (
//         <svg ref={svgRef} className="snake-svg-overlay" aria-hidden="true">
//             {SNAKE_LAYERS.map((layer, index) => (
//                 <path key={index} data-snake-layer={index} fill="none" stroke="#ed0180" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={layer.opacity} />
//             ))}
//         </svg>
//     )

// const LogoCard = ({ item, nodeId }: LogoCardProps) => {
//     const { name, width, height, borderClass } = item

//     return (
//         <div data-node-id={nodeId} className={`${CARD_BASE_CLASS} ${borderClass}`.trim()}>
//             <div className="client-logos-animate">
//                 <Image className="face client-logo-img front" src={`${BASE_PATH}/${name}-logo.png`} alt={`${name}-logo`} width={width} height={height} />
//                 <Image className="face client-logo-img back" src={`${BASE_PATH}/${name}-color-logo.png`} alt={`${name}-color-logo`} width={width} height={height} />
//             </div>
//         </div>
//     )
// }

// const Clientele = () => {
//     const sectionRef = useRef<HTMLElement>(null)
//     const desktopWrapperRef = useRef<HTMLDivElement>(null)
//     const mobileWrapperRef = useRef<HTMLDivElement>(null)
//     const desktopSvgRef = useRef<SVGSVGElement>(null)
//     const mobileSvgRef = useRef<SVGSVGElement>(null)

//     useGSAP(() => {
//         const section = sectionRef.current
//         const desktopWrapper = desktopWrapperRef.current
//         const mobileWrapper = mobileWrapperRef.current
//         const desktopSvg = desktopSvgRef.current
//         const mobileSvg = mobileSvgRef.current

//         if (!section || !desktopWrapper || !mobileWrapper || !desktopSvg || !mobileSvg) return

//         const mediaQuery = window.matchMedia(MOBILE_QUERY)
//         const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

//         let isInView = false
//         let isHovering = false
//         let isTickerRunning = false
//         let lastHoveredId: string | null = null
//         let activeNodeId: string | null = null
//         let activeWrapper: HTMLElement | null = null
//         let activeGraph: GridGraph | null = null
//         let activePaths: SVGPathElement[] = []
//         let queue: QueueSegment[] = []
//         let recentEdgeKeys: string[] = []
//         let headProgress = 0
//         let resumeCall: gsap.core.Tween | null = null

//         const getContext = () => mediaQuery.matches ? { wrapper: mobileWrapper, svg: mobileSvg, otherSvg: desktopSvg, rows: MOBILE_ROWS } : { wrapper: desktopWrapper, svg: desktopSvg, otherSvg: mobileSvg, rows: DESKTOP_ROWS }
//         const getPaths = (svg: SVGSVGElement) => Array.from(svg.querySelectorAll<SVGPathElement>("path[data-snake-layer]"))

//         const clearSnakePaths = (svg?: SVGSVGElement) => {
//             const targets = svg ? [svg] : [desktopSvg, mobileSvg]
//             targets.forEach((el) => { el.querySelectorAll<SVGPathElement>("path[data-snake-layer]").forEach((p) => { p.setAttribute("d", "")}) })
//         }

//         const setActiveCard = (wrapper: HTMLElement | null, nodeId: string | null) => {
//             section.querySelectorAll(".clientele-logo-card.is-snake-active").forEach((el) => {
//                 el.classList.remove("is-snake-active")
//             })
//             activeNodeId = nodeId
//             if (wrapper && nodeId) { wrapper.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`)?.classList.add("is-snake-active") }
//         }

//         const clearHoverClasses = () => {
//             section.querySelectorAll(".clientele-logo-card.is-hovered").forEach((el) => {
//                 el.classList.remove("is-hovered")
//             })
//         }

//         const chooseAdjacentCard = (adjacentIds: string[], preferExclude: string | null): string => {
//             if (adjacentIds.length === 1) return adjacentIds[0]
//             const pool = preferExclude
//                 ? adjacentIds.filter((id) => id !== preferExclude)
//                 : adjacentIds
//             return pickRandom(pool.length ? pool : adjacentIds)
//         }

//         const pickNextVertex = (graph: GridGraph, from: string, to: string): string => {
//             const candidates = (graph.adjacency[to] || []).filter((n) => n !== from)
//             if (candidates.length === 0) return from
//             if (candidates.length === 1) return candidates[0]

//             // Prefer edges not recently visited so the snake explores broadly across the grid
//             const fresh = candidates.filter((next) => !recentEdgeKeys.includes(makeEdgeKey(to, next)))
//             return pickRandom(fresh.length ? fresh : candidates)
//         }

//         const syncStrokeWidth = (paths: SVGPathElement[], graph: GridGraph) => {
//             const sw = `${Math.max(2, graph.strokeWidth + 0.5)}`
//             paths.forEach((p) => p.setAttribute("stroke-width", sw))
//         }

//         const renderSnake = () => {
//             if (!activePaths.length || !queue.length) return
//             const tailProgress = Math.max(0, headProgress - SNAKE_LENGTH_EDGES)
//             const span = headProgress - tailProgress

//             SNAKE_LAYERS.forEach((layer, idx) => {
//                 const layerStart = tailProgress + layer.from * span
//                 activePaths[idx]?.setAttribute("d", buildSubPathD(queue, layerStart, headProgress))
//             })
//         }

//         const tick = (_time: number, deltaMs: number) => {
//             if (!isInView || isHovering || reducedMotion.matches || !activeGraph || !activeWrapper || !queue.length) { return }
//             const dt = Math.min(deltaMs / 1000, 0.05)
//             const speedPx = Math.max(95, activeGraph.cardWidth * SPEED_FACTOR)

//             let currentSeg = queue[queue.length - 1]
//             headProgress += (dt * speedPx) / currentSeg.pxLength

//             while (headProgress >= currentSeg.endS) {
//                 const nextTo = pickNextVertex(activeGraph, currentSeg.from, currentSeg.to)
//                 const nextSeg = buildQueueSegment(activeGraph, currentSeg.to, nextTo, currentSeg.endS)
//                 queue.push(nextSeg)

//                 recentEdgeKeys.push(nextSeg.edgeKey)
//                 if (recentEdgeKeys.length > RECENT_EDGE_MEMORY) { recentEdgeKeys.shift() }

//                 // Flip a card adjacent to the newly entered border
//                 const nextCardId = chooseAdjacentCard(nextSeg.adjacentNodeIds, activeNodeId)
//                 if (nextCardId !== activeNodeId) { setActiveCard(activeWrapper, nextCardId) }

//                 currentSeg = nextSeg
//             }

//             const tailProgress = Math.max(0, headProgress - SNAKE_LENGTH_EDGES)
//             while (queue.length > 1 && queue[0].endS < tailProgress - 0.1) { queue.shift() }
//             renderSnake()
//         }

//         const attachTicker = () => {
//             if (isTickerRunning || reducedMotion.matches) return
//             isTickerRunning = true
//             gsap.ticker.add(tick)
//         }

//         const detachTicker = () => {
//             if (!isTickerRunning) return
//             isTickerRunning = false
//             gsap.ticker.remove(tick)
//         }

//         const stopSnake = (fadeOut = true) => {
//             detachTicker()
//             setActiveCard(null, null)

//             if (fadeOut) {
//                 gsap.killTweensOf([desktopSvg, mobileSvg])
//                 gsap.to([desktopSvg, mobileSvg], {
//                     opacity: 0,
//                     duration: 0.18,
//                     ease: "power2.out",
//                     onComplete: () => {
//                         if (!isTickerRunning) clearSnakePaths()
//                     },
//                 })
//             } else {
//                 gsap.killTweensOf([desktopSvg, mobileSvg])
//                 gsap.set([desktopSvg, mobileSvg], { opacity: 0 })
//                 clearSnakePaths()
//             }
//         }

//         const startSnakeFromRandom = (excludeNodeId?: string | null) => {
//             if (!isInView || isHovering || reducedMotion.matches) return

//             const { wrapper, svg, otherSvg, rows } = getContext()
//             const graph = buildGridGraphFromDOM(wrapper, rows)
//             if (!graph) return

//             const allEdges = Object.values(graph.edges)
//             if (!allEdges.length) return

//             const preferredEdges = excludeNodeId
//                 ? allEdges.filter((e) => !e.adjacentNodeIds.includes(excludeNodeId))
//                 : allEdges
//             const startEdge = pickRandom(preferredEdges.length ? preferredEdges : allEdges)
//             const reverse = Math.random() < 0.5
//             const from = reverse ? startEdge.b : startEdge.a
//             const to = reverse ? startEdge.a : startEdge.b

//             activeWrapper = wrapper
//             activeGraph = graph
//             activePaths = getPaths(svg)
//             syncStrokeWidth(activePaths, graph)

//             queue = [buildQueueSegment(graph, from, to, 0)]
//             recentEdgeKeys = [startEdge.key]
//             headProgress = 0.02

//             clearSnakePaths(otherSvg)
//             gsap.killTweensOf([svg, otherSvg])
//             gsap.set(otherSvg, { opacity: 0 })
//             gsap.to(svg, { opacity: 1, duration: 0.2, ease: "power2.out" })

//             const startCardId = chooseAdjacentCard(startEdge.adjacentNodeIds, excludeNodeId ?? null)
//             setActiveCard(wrapper, startCardId)

//             renderSnake()
//             attachTicker()
//         }

//         const handleCardEnter = (event: Event) => {
//             const card = event.currentTarget as HTMLElement
//             resumeCall?.kill()
//             resumeCall = null

//             isHovering = true
//             lastHoveredId = card.dataset.nodeId ?? null

//             stopSnake(true)
//             clearHoverClasses()
//             card.classList.add("is-hovered")
//         }

//         const handleCardLeave = (event: Event) => {
//             const card = event.currentTarget as HTMLElement
//             card.classList.remove("is-hovered")

//             resumeCall?.kill()
//             resumeCall = gsap.delayedCall(LEAVE_DEBOUNCE, () => {
//                 resumeCall = null
//                 isHovering = false
//                 if (isInView) {
//                     startSnakeFromRandom(lastHoveredId)
//                 }
//             })
//         }

//         let resizeRaf = 0
//         const handleResize = () => {
//             if (!isInView || isHovering || reducedMotion.matches) return
//             cancelAnimationFrame(resizeRaf)
//             resizeRaf = requestAnimationFrame(() => {
//                 const { wrapper, rows } = getContext()
//                 if (wrapper !== activeWrapper || !queue.length) {
//                     startSnakeFromRandom()
//                     return
//                 }

//                 const newGraph = buildGridGraphFromDOM(wrapper, rows)
//                 if (!newGraph) return

//                 activeGraph = newGraph
//                 syncStrokeWidth(activePaths, newGraph)
//                 queue = queue.map((seg) => buildQueueSegment(newGraph, seg.from, seg.to, seg.startS))
//                 renderSnake()
//             })
//         }

//         const handleBreakpointChange = () => {
//             if (isInView && !isHovering) {
//                 startSnakeFromRandom()
//             }
//         }

//         const cards = section.querySelectorAll<HTMLElement>(".clientele-logo-card")
//         cards.forEach((card) => {
//             card.addEventListener("mouseenter", handleCardEnter)
//             card.addEventListener("mouseleave", handleCardLeave)
//         })

//         window.addEventListener("resize", handleResize)
//         mediaQuery.addEventListener("change", handleBreakpointChange)

//         const scrollTrigger = ScrollTrigger.create({
//             trigger: section,
//             start: "top 80%",
//             end: "bottom 20%",
//             onEnter: () => {
//                 isInView = true
//                 if (!isHovering) startSnakeFromRandom()
//             },
//             onEnterBack: () => {
//                 isInView = true
//                 if (!isHovering) startSnakeFromRandom()
//             },
//             onLeave: () => {
//                 isInView = false
//                 stopSnake(true)
//             },
//             onLeaveBack: () => {
//                 isInView = false
//                 stopSnake(true)
//             },
//         })

//         if (scrollTrigger.isActive && !isInView) {
//             isInView = true
//             startSnakeFromRandom()
//         }

//         return () => {
//             cancelAnimationFrame(resizeRaf)
//             resumeCall?.kill()
//             stopSnake(false)
//             clearHoverClasses()
//             scrollTrigger.kill()
//             window.removeEventListener("resize", handleResize)
//             mediaQuery.removeEventListener("change", handleBreakpointChange)
//             cards.forEach((card) => {
//                 card.removeEventListener("mouseenter", handleCardEnter)
//                 card.removeEventListener("mouseleave", handleCardLeave)
//             })
//         }
//     }, { scope: sectionRef })

//     return (
//         <section ref={sectionRef} className="section clientele-section" style={{ paddingTop: 0 }}>
//             <div className="container relative">
//                 <div className="clientele-text absolute top-0 z-[5]">
//                     <h2 className="font-semibold">Brands We Partnered With Last Year</h2>

//                     <p className="text-18 font-normal w-[585px] mt-[20px]">
//                         A selection of the businesses RarePixels designed and built for over the past year, across UI/UX, development, branding and social media.
//                     </p>
//                 </div>

//                 <div ref={desktopWrapperRef} className="clientele-logos-wrapper clientele-logos-desktop relative flex flex-col pt-[75px]">
//                     <SnakeOverlay svgRef={desktopSvgRef} />
//                     {DESKTOP_ROWS.map((row, rowIndex) => (
//                         <div key={`desktop-row-${rowIndex}`} className="clientele-logos flex justify-end">
//                             {row.map((item, colIndex) => (
//                                 <LogoCard
//                                     key={`desktop-${rowIndex}-${colIndex}-${item.name}`}
//                                     item={item}
//                                     nodeId={`${rowIndex}-${colIndex}`}
//                                 />
//                             ))}
//                         </div>
//                     ))}
//                 </div>

//                 <div ref={mobileWrapperRef} className="clientele-logos-wrapper clientele-logos-mobile relative hidden max-sm:flex flex-col">
//                     <SnakeOverlay svgRef={mobileSvgRef} />
//                     {MOBILE_ROWS.map((row, rowIndex) => (
//                         <div key={`mobile-row-${rowIndex}`} className="clientele-logos flex justify-end">
//                             {row.map((item, colIndex) => (
//                                 <LogoCard
//                                     key={`mobile-${rowIndex}-${colIndex}-${item.name}`}
//                                     item={item}
//                                     nodeId={`${rowIndex}-${colIndex}`}
//                                 />
//                             ))}
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default Clientele








































"use client"

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import "./clientele.css"

gsap.registerPlugin(ScrollTrigger)

interface ClientLogoItem { name: string; width: number; height: number; borderClass: string }
interface LogoCardProps { item: ClientLogoItem; nodeId: string; }
interface Point { x: number; y: number; }
interface CornerInfo { radius: number; neighbors: string[]; }
interface GridEdge { key: string; a: string; b: string; adjacentNodeIds: string[]; length: number; }
interface GridGraph { vertices: Record<string, Point>; adjacency: Record<string, string[]>; edges: Record<string, GridEdge>; corners: Record<string, CornerInfo>; strokeWidth: number; cardWidth: number; }
type CurvePiece = | { kind: "straight"; length: number; p0: Point; p1: Point; } | { kind: "arc"; length: number; center: Point; radius: number; uStart: Point; uEnd: Point; alphaStart: number; alphaEnd: number; }
interface QueueSegment { edgeKey: string; from: string; to: string; adjacentNodeIds: string[]; startS: number; endS: number; pxLength: number; pieces: CurvePiece[]; }

const BASE_PATH = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/homepage/clientele"
const CARD_BASE_CLASS = "w-[320px] h-[174px] border-[2px] border-[#d8d8d8] clientele-logo-card"

// Tuning knobs
const SNAKE_LENGTH_EDGES = 1.3
const SPEED_FACTOR = 0.95 // cardWidths traveled per second
const RECENT_EDGE_MEMORY = 5
const MOBILE_QUERY = "(max-width: 639px)"

// 5 stacked SVG layers producing a smooth #ed0180 fade (25% tail -> 100% solid head)
// Per-layer alphas compensate for cumulative stacking: 1 - Π(1 - a_i)
const SNAKE_LAYERS = [
    { from: 0.0, opacity: 0.25 },
    { from: 0.18, opacity: 0.27 },
    { from: 0.35, opacity: 0.42 },
    { from: 0.5, opacity: 0.56 },
    { from: 0.65, opacity: 1.0 },
] as const

const DESKTOP_ROWS: ClientLogoItem[][] = [
    [
        { name: "djk", width: 190, height: 56, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
        { name: "vnc", width: 111, height: 130, borderClass: "border-b-0 rounded-tr-[20px]" },
    ],
    [
        { name: "achordix", width: 108, height: 110, borderClass: "border-b-0 border-r-0 rounded-tl-[20px]" },
        { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0 border-r-0" },
        { name: "blupeak", width: 133, height: 125, borderClass: "border-b-0 border-r-0" },
        { name: "achordix", width: 108, height: 110, borderClass: "border-b-0" },
    ],
    [
        { name: "mugoray", width: 188, height: 121, borderClass: "border-r-0 rounded-tl-[20px]" },
        { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
        { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
        { name: "seereen", width: 224, height: 36, borderClass: "border-r-0" },
        { name: "steamovap", width: 250, height: 89, borderClass: "" },
    ],
    [
        { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0 rounded-bl-[20px]" },
        { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0 border-r-0" },
        { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 border-r-0" },
        { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
        { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[20px]" },
    ],
]

const MOBILE_ROWS: ClientLogoItem[][] = [
    [
        { name: "djk", width: 190, height: 56, borderClass: "border-b-0 rounded-tl-[10px] rounded-tr-[10px]" },
    ],
    [
        { name: "vnc", width: 111, height: 130, borderClass: "border-r-0 border-b-0 rounded-tl-[10px]" },
        { name: "vnc", width: 111, height: 130, borderClass: "border-r-0 border-b-0" },
        { name: "dfolds", width: 258, height: 58, borderClass: "border-b-0" },
    ],
    [
        { name: "blupeak", width: 133, height: 125, borderClass: "border-r-0 border-b-0" },
        { name: "achordix", width: 108, height: 110, borderClass: "border-r-0 border-b-0" },
        { name: "mugoray", width: 188, height: 121, borderClass: "border-b-0" },
    ],
    [
        { name: "coglateral", width: 270, height: 63, borderClass: "border-r-0" },
        { name: "autobot", width: 266, height: 44, borderClass: "border-r-0" },
        { name: "seereen", width: 224, height: 36, borderClass: "" },
    ],
    [
        { name: "steamovap", width: 250, height: 89, borderClass: "border-t-0 border-r-0" },
        { name: "pious", width: 203, height: 80, borderClass: "border-t-0 border-r-0" },
        { name: "unipharma", width: 242, height: 62, borderClass: "border-t-0" },
    ],
    [
        { name: "flashbook", width: 256, height: 31, borderClass: "border-t-0 rounded-bl-[10px] border-r-0" },
        { name: "love", width: 163, height: 138, borderClass: "border-t-0 border-r-0" },
        { name: "ventek", width: 190, height: 56, borderClass: "border-t-0 rounded-br-[10px]" },
    ],
]

const vKey = (r: number, c: number) => `${r},${c}`
const makeEdgeKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)

const avg = (nums: number[]) => nums.reduce((sum, n) => sum + n, 0) / nums.length

const unitVec = (dx: number, dy: number): Point => {
    const len = Math.hypot(dx, dy) || 1
    return { x: dx / len, y: dy / len }
}

const pickRandom = <T,>(items: T[]): T => items[Math.floor(Math.random() * items.length)]

// Build a planar border-line graph directly from rendered card rects and CSS borders
const buildGridGraphFromDOM = (wrapper: HTMLElement, rows: ClientLogoItem[][]): GridGraph | null => {
    const wrapperRect = wrapper.getBoundingClientRect()
    if (wrapperRect.width === 0 || wrapperRect.height === 0) return null

    const numRows = rows.length
    const maxCols = Math.max(...rows.map((r) => r.length))

    const rowYSamples: number[][] = Array.from({ length: numRows + 1 }, () => [])
    const colXSamples: number[][] = Array.from({ length: maxCols + 1 }, () => [])
    const vertexRadiiSamples: Record<string, number[]> = {}
    const widths: number[] = []
    let strokeWidth = 2

    const registerRadius = (key: string, radiusPx: number) => {
        if (!vertexRadiiSamples[key]) vertexRadiiSamples[key] = []
        vertexRadiiSamples[key].push(radiusPx)
    }

    const edges: Record<string, GridEdge> = {}
    const adjacencySet: Record<string, Set<string>> = {}

    const addEdge = (a: string, b: string, nodeId: string) => {
        const key = makeEdgeKey(a, b)
        if (!edges[key]) {
            edges[key] = { key, a, b, adjacentNodeIds: [], length: 0 }
        }
        if (!edges[key].adjacentNodeIds.includes(nodeId)) {
            edges[key].adjacentNodeIds.push(nodeId)
        }
        if (!adjacencySet[a]) adjacencySet[a] = new Set()
        if (!adjacencySet[b]) adjacencySet[b] = new Set()
        adjacencySet[a].add(b)
        adjacencySet[b].add(a)
    }

    rows.forEach((row, rowIndex) => {
        const startCol = maxCols - row.length
        row.forEach((_, colIndex) => {
            const col = startCol + colIndex
            const nodeId = `${rowIndex}-${colIndex}`
            const el = wrapper.querySelector<HTMLElement>(`[data-node-id="${nodeId}"]`)
            if (!el) return

            const rect = el.getBoundingClientRect()
            const cs = window.getComputedStyle(el)
            const bt = parseFloat(cs.borderTopWidth) || 0
            const br = parseFloat(cs.borderRightWidth) || 0
            const bb = parseFloat(cs.borderBottomWidth) || 0
            const bl = parseFloat(cs.borderLeftWidth) || 0

            const maxB = Math.max(bt, br, bb, bl)
            if (maxB > 0) strokeWidth = maxB
            widths.push(rect.width)

            if (bt > 0) rowYSamples[rowIndex].push(rect.top - wrapperRect.top + bt / 2)
            if (bb > 0) rowYSamples[rowIndex + 1].push(rect.bottom - wrapperRect.top - bb / 2)
            if (bl > 0) colXSamples[col].push(rect.left - wrapperRect.left + bl / 2)
            if (br > 0) colXSamples[col + 1].push(rect.right - wrapperRect.left - br / 2)

            const tl = vKey(rowIndex, col)
            const tr = vKey(rowIndex, col + 1)
            const blV = vKey(rowIndex + 1, col)
            const brV = vKey(rowIndex + 1, col + 1)

            registerRadius(tl, parseFloat(cs.borderTopLeftRadius) || 0)
            registerRadius(tr, parseFloat(cs.borderTopRightRadius) || 0)
            registerRadius(blV, parseFloat(cs.borderBottomLeftRadius) || 0)
            registerRadius(brV, parseFloat(cs.borderBottomRightRadius) || 0)

            addEdge(tl, tr, nodeId)
            addEdge(blV, brV, nodeId)
            addEdge(tl, blV, nodeId)
            addEdge(tr, brV, nodeId)
        })
    })

    const colX = colXSamples.map((samples) => (samples.length ? avg(samples) : 0))
    const rowY = rowYSamples.map((samples) => (samples.length ? avg(samples) : 0))

    const vertices: Record<string, Point> = {}
    for (let r = 0; r <= numRows; r++) {
        for (let c = 0; c <= maxCols; c++) {
            const key = vKey(r, c)
            if (adjacencySet[key]) {
                vertices[key] = { x: colX[c], y: rowY[r] }
            }
        }
    }

    const adjacency: Record<string, string[]> = {}
    Object.entries(adjacencySet).forEach(([key, set]) => {
        adjacency[key] = Array.from(set)
    })

    Object.values(edges).forEach((edge) => {
        const pa = vertices[edge.a]
        const pb = vertices[edge.b]
        edge.length = Math.hypot(pb.x - pa.x, pb.y - pa.y)
    })

    // Only exposed outer degree-2 corners with a CSS border-radius curve around the vertex
    const corners: Record<string, CornerInfo> = {}
    Object.entries(adjacency).forEach(([key, neighbors]) => {
        if (neighbors.length !== 2) return
        const radii = vertexRadiiSamples[key]
        if (!radii || radii.length !== 1) return
        const centerRadius = Math.max(0, radii[0] - strokeWidth / 2)
        if (centerRadius > 0.5) {
            corners[key] = { radius: centerRadius, neighbors }
        }
    })

    return { vertices, adjacency, edges, corners, strokeWidth, cardWidth: widths.length ? avg(widths) : 200 }
}

// Build exact geometric pieces (straight line + optional rounded corner half-arcs) for a directed edge
const buildQueueSegment = (graph: GridGraph, from: string, to: string, startS: number): QueueSegment => {
    const edgeKey = makeEdgeKey(from, to)
    const edge = graph.edges[edgeKey]
    const pA = graph.vertices[from]
    const pB = graph.vertices[to]
    const rawLen = Math.hypot(pB.x - pA.x, pB.y - pA.y)
    const dir = unitVec(pB.x - pA.x, pB.y - pA.y)

    const pieces: CurvePiece[] = []

    let rStart = 0
    const startCorner = graph.corners[from]
    if (startCorner) {
        const other = startCorner.neighbors.find((n) => n !== to)
        if (other) {
            const pOther = graph.vertices[other]
            const otherLen = Math.hypot(pA.x - pOther.x, pA.y - pOther.y)
            rStart = Math.min(startCorner.radius, rawLen * 0.45, otherLen * 0.45)

            const uIn = unitVec(pA.x - pOther.x, pA.y - pOther.y)
            const center: Point = {
                x: pA.x - uIn.x * rStart + dir.x * rStart,
                y: pA.y - uIn.y * rStart + dir.y * rStart,
            }
            pieces.push({
                kind: "arc",
                length: 0.25 * Math.PI * rStart,
                center,
                radius: rStart,
                uStart: { x: -dir.x, y: -dir.y },
                uEnd: uIn,
                alphaStart: 0.5,
                alphaEnd: 1.0,
            })
        }
    }

    let rEnd = 0
    let endCornerArc: CurvePiece | null = null
    const endCorner = graph.corners[to]
    if (endCorner) {
        const other = endCorner.neighbors.find((n) => n !== from)
        if (other) {
            const pOther = graph.vertices[other]
            const otherLen = Math.hypot(pOther.x - pB.x, pOther.y - pB.y)
            rEnd = Math.min(endCorner.radius, rawLen * 0.45, otherLen * 0.45)

            const uOut = unitVec(pOther.x - pB.x, pOther.y - pB.y)
            const center: Point = {
                x: pB.x - dir.x * rEnd + uOut.x * rEnd,
                y: pB.y - dir.y * rEnd + uOut.y * rEnd,
            }
            endCornerArc = {
                kind: "arc",
                length: 0.25 * Math.PI * rEnd,
                center,
                radius: rEnd,
                uStart: { x: -uOut.x, y: -uOut.y },
                uEnd: dir,
                alphaStart: 0.0,
                alphaEnd: 0.5,
            }
        }
    }

    const straightStart: Point = { x: pA.x + dir.x * rStart, y: pA.y + dir.y * rStart }
    const straightEnd: Point = { x: pB.x - dir.x * rEnd, y: pB.y - dir.y * rEnd }
    const straightLen = Math.max(0, rawLen - rStart - rEnd)
    if (straightLen > 0.01) {
        pieces.push({
            kind: "straight",
            length: straightLen,
            p0: straightStart,
            p1: straightEnd,
        })
    }

    if (endCornerArc) {
        pieces.push(endCornerArc)
    }

    const pxLength = pieces.reduce((sum, p) => sum + p.length, 0) || 1

    return {
        edgeKey,
        from,
        to,
        adjacentNodeIds: edge.adjacentNodeIds,
        startS,
        endS: startS + 1,
        pxLength,
        pieces,
    }
}

const evalArcPoint = (piece: Extract<CurvePiece, { kind: "arc" }>, alpha: number): Point => {
    const theta = alpha * (Math.PI / 2)
    const cosT = Math.cos(theta)
    const sinT = Math.sin(theta)
    return {
        x: piece.center.x + (piece.uStart.x * cosT + piece.uEnd.x * sinT) * piece.radius,
        y: piece.center.y + (piece.uStart.y * cosT + piece.uEnd.y * sinT) * piece.radius,
    }
}

const buildSubPathD = (queue: QueueSegment[], sStart: number, sEnd: number): string => {
    if (sEnd <= sStart) return ""

    const commands: string[] = []
    let lastX = Number.NaN
    let lastY = Number.NaN

    const emitPoint = (pt: Point) => {
        if (Number.isNaN(lastX)) {
            commands.push(`M${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
            lastX = pt.x
            lastY = pt.y
            return
        }
        if (Math.hypot(pt.x - lastX, pt.y - lastY) >= 0.08) {
            commands.push(`L${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
            lastX = pt.x
            lastY = pt.y
        }
    }

    for (let i = 0; i < queue.length; i++) {
        const seg = queue[i]
        const segStart = Math.max(sStart, seg.startS)
        const segEnd = Math.min(sEnd, seg.endS)
        if (segEnd <= segStart) continue

        const d0 = (segStart - seg.startS) * seg.pxLength
        const d1 = (segEnd - seg.startS) * seg.pxLength

        let cursor = 0
        for (let j = 0; j < seg.pieces.length; j++) {
            const piece = seg.pieces[j]
            const pStart = cursor
            const pEnd = cursor + piece.length
            cursor = pEnd

            const o0 = Math.max(d0, pStart)
            const o1 = Math.min(d1, pEnd)
            if (o1 <= o0 || piece.length <= 0.001) continue

            const u0 = (o0 - pStart) / piece.length
            const u1 = (o1 - pStart) / piece.length

            if (piece.kind === "straight") {
                emitPoint({
                    x: piece.p0.x + (piece.p1.x - piece.p0.x) * u0,
                    y: piece.p0.y + (piece.p1.y - piece.p0.y) * u0,
                })
                emitPoint({
                    x: piece.p0.x + (piece.p1.x - piece.p0.x) * u1,
                    y: piece.p0.y + (piece.p1.y - piece.p0.y) * u1,
                })
            } else {
                const a0 = piece.alphaStart + (piece.alphaEnd - piece.alphaStart) * u0
                const a1 = piece.alphaStart + (piece.alphaEnd - piece.alphaStart) * u1
                const steps = Math.max(2, Math.ceil(Math.abs(a1 - a0) * 10))
                for (let step = 0; step <= steps; step++) {
                    const alpha = a0 + (a1 - a0) * (step / steps)
                    emitPoint(evalArcPoint(piece, alpha))
                }
            }
        }
    }

    return commands.join(" ")
}

const SnakeOverlay = ({ svgRef }: { svgRef: React.RefObject<SVGSVGElement | null> }) => (
    <svg ref={svgRef} className="snake-svg-overlay" aria-hidden="true">
        {SNAKE_LAYERS.map((layer, index) => (
            <path key={index} data-snake-layer={index} fill="none" stroke="#ed0180" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={layer.opacity} />
        ))}
    </svg>
)

const LogoCard = ({ item, nodeId }: LogoCardProps) => {
    const { name, width, height, borderClass } = item

    return (
        <div data-node-id={nodeId} className={`${CARD_BASE_CLASS} ${borderClass}`.trim()}>
            <div className="client-logos-animate">
                <Image className="face client-logo-img front" src={`${BASE_PATH}/${name}-logo.png`} alt={`${name}-logo`} width={width} height={height} />
                <Image className="face client-logo-img back" src={`${BASE_PATH}/${name}-color-logo.png`} alt={`${name}-color-logo`} width={width} height={height} />
            </div>
        </div>
    )
}

const Clientele = () => {
    const sectionRef = useRef<HTMLElement>(null)
    const desktopWrapperRef = useRef<HTMLDivElement>(null)
    const mobileWrapperRef = useRef<HTMLDivElement>(null)
    const desktopSvgRef = useRef<SVGSVGElement>(null)
    const mobileSvgRef = useRef<SVGSVGElement>(null)

    useGSAP(() => {
        const section = sectionRef.current
        const desktopWrapper = desktopWrapperRef.current
        const mobileWrapper = mobileWrapperRef.current
        const desktopSvg = desktopSvgRef.current
        const mobileSvg = mobileSvgRef.current

        if (!section || !desktopWrapper || !mobileWrapper || !desktopSvg || !mobileSvg) return

        const mediaQuery = window.matchMedia(MOBILE_QUERY)
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

        let isInView = false
        let isTickerRunning = false
        let activeWrapper: HTMLElement | null = null
        let activeGraph: GridGraph | null = null
        let activePaths: SVGPathElement[] = []
        let queue: QueueSegment[] = []
        let recentEdgeKeys: string[] = []
        let headProgress = 0

        const getContext = () => mediaQuery.matches
            ? { wrapper: mobileWrapper, svg: mobileSvg, otherSvg: desktopSvg, rows: MOBILE_ROWS }
            : { wrapper: desktopWrapper, svg: desktopSvg, otherSvg: mobileSvg, rows: DESKTOP_ROWS }

        const getPaths = (svg: SVGSVGElement) => Array.from(svg.querySelectorAll<SVGPathElement>("path[data-snake-layer]"))

        const clearSnakePaths = (svg?: SVGSVGElement) => {
            const targets = svg ? [svg] : [desktopSvg, mobileSvg]
            targets.forEach((el) => { el.querySelectorAll<SVGPathElement>("path[data-snake-layer]").forEach((p) => { p.setAttribute("d", "") }) })
        }

        const pickNextVertex = (graph: GridGraph, from: string, to: string): string => {
            const candidates = (graph.adjacency[to] || []).filter((n) => n !== from)
            if (candidates.length === 0) return from
            if (candidates.length === 1) return candidates[0]

            // Prefer edges not recently visited so the snake explores broadly across the grid
            const fresh = candidates.filter((next) => !recentEdgeKeys.includes(makeEdgeKey(to, next)))
            return pickRandom(fresh.length ? fresh : candidates)
        }

        const syncStrokeWidth = (paths: SVGPathElement[], graph: GridGraph) => {
            const sw = `${Math.max(2, graph.strokeWidth + 0.5)}`
            paths.forEach((p) => p.setAttribute("stroke-width", sw))
        }

        const renderSnake = () => {
            if (!activePaths.length || !queue.length) return
            const tailProgress = Math.max(0, headProgress - SNAKE_LENGTH_EDGES)
            const span = headProgress - tailProgress

            SNAKE_LAYERS.forEach((layer, idx) => {
                const layerStart = tailProgress + layer.from * span
                activePaths[idx]?.setAttribute("d", buildSubPathD(queue, layerStart, headProgress))
            })
        }

        const tick = (_time: number, deltaMs: number) => {
            if (!isInView || reducedMotion.matches || !activeGraph || !activeWrapper || !queue.length) { return }
            const dt = Math.min(deltaMs / 1000, 0.05)
            const speedPx = Math.max(95, activeGraph.cardWidth * SPEED_FACTOR)

            let currentSeg = queue[queue.length - 1]
            headProgress += (dt * speedPx) / currentSeg.pxLength

            while (headProgress >= currentSeg.endS) {
                const nextTo = pickNextVertex(activeGraph, currentSeg.from, currentSeg.to)
                const nextSeg = buildQueueSegment(activeGraph, currentSeg.to, nextTo, currentSeg.endS)
                queue.push(nextSeg)

                recentEdgeKeys.push(nextSeg.edgeKey)
                if (recentEdgeKeys.length > RECENT_EDGE_MEMORY) { recentEdgeKeys.shift() }

                currentSeg = nextSeg
            }

            const tailProgress = Math.max(0, headProgress - SNAKE_LENGTH_EDGES)
            while (queue.length > 1 && queue[0].endS < tailProgress - 0.1) { queue.shift() }
            renderSnake()
        }

        const attachTicker = () => {
            if (isTickerRunning || reducedMotion.matches) return
            isTickerRunning = true
            gsap.ticker.add(tick)
        }

        const detachTicker = () => {
            if (!isTickerRunning) return
            isTickerRunning = false
            gsap.ticker.remove(tick)
        }

        const stopSnake = (fadeOut = true) => {
            detachTicker()

            if (fadeOut) {
                gsap.killTweensOf([desktopSvg, mobileSvg])
                gsap.to([desktopSvg, mobileSvg], {
                    opacity: 0,
                    duration: 0.18,
                    ease: "power2.out",
                    onComplete: () => {
                        if (!isTickerRunning) clearSnakePaths()
                    },
                })
            } else {
                gsap.killTweensOf([desktopSvg, mobileSvg])
                gsap.set([desktopSvg, mobileSvg], { opacity: 0 })
                clearSnakePaths()
            }
        }

        const startSnakeFromRandom = () => {
            if (!isInView || reducedMotion.matches) return

            const { wrapper, svg, otherSvg, rows } = getContext()
            const graph = buildGridGraphFromDOM(wrapper, rows)
            if (!graph) return

            const allEdges = Object.values(graph.edges)
            if (!allEdges.length) return

            const startEdge = pickRandom(allEdges)
            const reverse = Math.random() < 0.5
            const from = reverse ? startEdge.b : startEdge.a
            const to = reverse ? startEdge.a : startEdge.b

            activeWrapper = wrapper
            activeGraph = graph
            activePaths = getPaths(svg)
            syncStrokeWidth(activePaths, graph)

            queue = [buildQueueSegment(graph, from, to, 0)]
            recentEdgeKeys = [startEdge.key]
            headProgress = 0.02

            clearSnakePaths(otherSvg)
            gsap.killTweensOf([svg, otherSvg])
            gsap.set(otherSvg, { opacity: 0 })
            gsap.to(svg, { opacity: 1, duration: 0.2, ease: "power2.out" })

            renderSnake()
            attachTicker()
        }

        let resizeRaf = 0
        const handleResize = () => {
            if (!isInView || reducedMotion.matches) return
            cancelAnimationFrame(resizeRaf)
            resizeRaf = requestAnimationFrame(() => {
                const { wrapper, rows } = getContext()
                if (wrapper !== activeWrapper || !queue.length) {
                    startSnakeFromRandom()
                    return
                }

                const newGraph = buildGridGraphFromDOM(wrapper, rows)
                if (!newGraph) return

                activeGraph = newGraph
                syncStrokeWidth(activePaths, newGraph)
                queue = queue.map((seg) => buildQueueSegment(newGraph, seg.from, seg.to, seg.startS))
                renderSnake()
            })
        }

        const handleBreakpointChange = () => {
            if (isInView) {
                startSnakeFromRandom()
            }
        }

        window.addEventListener("resize", handleResize)
        mediaQuery.addEventListener("change", handleBreakpointChange)

        const scrollTrigger = ScrollTrigger.create({
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            onEnter: () => {
                isInView = true
                startSnakeFromRandom()
            },
            onEnterBack: () => {
                isInView = true
                startSnakeFromRandom()
            },
            onLeave: () => {
                isInView = false
                stopSnake(true)
            },
            onLeaveBack: () => {
                isInView = false
                stopSnake(true)
            },
        })

        if (scrollTrigger.isActive && !isInView) {
            isInView = true
            startSnakeFromRandom()
        }

        return () => {
            cancelAnimationFrame(resizeRaf)
            stopSnake(false)
            scrollTrigger.kill()
            window.removeEventListener("resize", handleResize)
            mediaQuery.removeEventListener("change", handleBreakpointChange)
        }
    }, { scope: sectionRef })

    return (
        <section ref={sectionRef} className="section clientele-section" style={{ paddingTop: 0 }}>
            <div className="container relative">
                <div className="clientele-text absolute top-0 z-[5]">
                    <h2 className="font-semibold">Brands We Partnered With Last Year</h2>

                    <p className="text-18 font-normal w-[585px] mt-[20px]">
                        A selection of the businesses RarePixels designed and built for over the past year, across UI/UX, development, branding and social media.
                    </p>
                </div>

                <div ref={desktopWrapperRef} className="clientele-logos-wrapper clientele-logos-desktop relative flex flex-col pt-[75px]">
                    <SnakeOverlay svgRef={desktopSvgRef} />
                    {DESKTOP_ROWS.map((row, rowIndex) => (
                        <div key={`desktop-row-${rowIndex}`} className="clientele-logos flex justify-end">
                            {row.map((item, colIndex) => (
                                <LogoCard
                                    key={`desktop-${rowIndex}-${colIndex}-${item.name}`}
                                    item={item}
                                    nodeId={`${rowIndex}-${colIndex}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>

                <div ref={mobileWrapperRef} className="clientele-logos-wrapper clientele-logos-mobile relative hidden max-sm:flex flex-col">
                    <SnakeOverlay svgRef={mobileSvgRef} />
                    {MOBILE_ROWS.map((row, rowIndex) => (
                        <div key={`mobile-row-${rowIndex}`} className="clientele-logos flex justify-end">
                            {row.map((item, colIndex) => (
                                <LogoCard
                                    key={`mobile-${rowIndex}-${colIndex}-${item.name}`}
                                    item={item}
                                    nodeId={`${rowIndex}-${colIndex}`}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Clientele
