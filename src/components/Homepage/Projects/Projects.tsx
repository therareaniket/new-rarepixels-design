// 'use client'

// import { useState, useRef, useEffect, forwardRef } from "react";
// import gsap from "gsap";
// import "./projects.css";

// const CDN_URL = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev";
// type ProjectItem = { id: string; title: string; servicesChip: string, serviceProvided: string; videoSrc: string; thumbNail: string; foreGroundColor: "black" | "white"; };

// const PROJECT_DATA: ProjectItem[] = [
//     { id: "proj-1", title: "Steamovap", servicesChip: "Website Design & Development", serviceProvided: "Website Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/steamovap-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/steamovap-project-tmbn.png`, foreGroundColor: "black" },
//     { id: "proj-2", title: "DJK", servicesChip: "Website Design & Development", serviceProvided: "Website Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/djk-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/djk-project-tmbn.png`, foreGroundColor: "black" },
//     { id: "proj-3", title: "DashCore", servicesChip: "SaaS Product Design & Development", serviceProvided: "SaaS Product Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/ra-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/ra-project-tmbn.png`, foreGroundColor: "white" },
//     { id: "proj-4", title: "Mugoray", servicesChip: "Branding, Social Media Management, E-commerce Design & Development", serviceProvided: "Branding, Social Media Management, E-commerce Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/mugoray-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/mugoray-project-tmbn.png`, foreGroundColor: "white" },
//     { id: "proj-5", title: "Cameriz", servicesChip: "E-commerce Design & Development", serviceProvided: "E-commerce Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/cameriz-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/cameriz-project-tmbn.png`, foreGroundColor: "black" },
//     { id: "proj-6", title: "Lalita", servicesChip: "Branding & Social Media Management", serviceProvided: "Branding & Social Media Management", videoSrc: `${CDN_URL}/images/homepage/projects/lalita-project.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/lalita-project-tmbn.png`, foreGroundColor: "white" },
//     { id: "proj-7", title: "A.U.T.O.B.O.T", servicesChip: "Book Design", serviceProvided: "Book Design", videoSrc: `${CDN_URL}/images/homepage/projects/autobot-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/autobot-project-tmbn.png`, foreGroundColor: "white" },
// ];

// export default function Projects() {
//     const [activeIndex, setActiveIndex] = useState(0);
//     // Synced immediately to match the landing timing of the main card slide
//     const [settledIndex, setSettledIndex] = useState(0);
//     const [direction, setDirection] = useState<1 | -1>(1);

//     const sectionRef = useRef<HTMLElement>(null);
//     const [sectionNear, setSectionNear] = useState(false);

//     useEffect(() => {
//         const el = sectionRef.current;
//         if (!el) return;
//         const io = new IntersectionObserver(([e]) => {
//             if (e.isIntersecting) { setSectionNear(true); io.disconnect(); }
//         }, { rootMargin: "400px 0px" });
//         io.observe(el);
//         return () => io.disconnect();
//     }, []);

//     const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
//     const prevIndexRef = useRef<number>(0);

//     const handleNext = () => { setDirection(1); setActiveIndex((prev) => Math.min(prev + 1, PROJECT_DATA.length - 1)); };
//     const handlePrev = () => { setDirection(-1); setActiveIndex((prev) => Math.max(prev - 1, 0)); };

//     const handleSetActive = (index: number) => { if (index === activeIndex) return; setDirection(index > activeIndex ? 1 : -1); setActiveIndex(index); };

//     // GSAP Sliding, Tilting, and Filter Animation
//     useEffect(() => {
//         if (cardRefs.current.length === 0) return;

//         const previousIndex = prevIndexRef.current;
//         const isMovingForward = activeIndex >= previousIndex;

//         const firstCard = cardRefs.current[0];
//         if (!firstCard) return;

//         const style = window.getComputedStyle(firstCard.parentElement!);
//         const gap = parseFloat(style.gap) || 0;
//         const cardWidth = firstCard.offsetWidth;
//         const stepSize = cardWidth + gap;

//         const targetX = -activeIndex * stepSize;
//         const baseDelay = 0.08;

//         // Update settledIndex right when the primary slide animation finishes (at 1 second duration)
//         // This removes any lag so text/video switches instantly when the card snaps into place.
//         const animationDuration = 1;
//         const maxDelay = baseDelay + 0.15 + PROJECT_DATA.length * 0.08;

//         const timer = setTimeout(() => {
//             setSettledIndex(activeIndex);
//         }, (baseDelay + animationDuration) * 1000);

//         cardRefs.current.forEach((card, i) => {
//             if (!card) return;

//             let delay = baseDelay;

//             if (isMovingForward) {
//                 if (i > previousIndex) { delay = baseDelay + 0.15 + (i - (previousIndex + 1)) * 0.08; }
//             } else {
//                 if (i < previousIndex) { delay = baseDelay + 0.15 + (previousIndex - 1 - i) * 0.08; }
//             }

//             const tiltAngle = isMovingForward ? -5 : 5;
//             const isTargetActive = i === activeIndex;

//             gsap.killTweensOf(card);

//             gsap.timeline({ delay })
//                 .to(card, {
//                     x: targetX,
//                     rotation: tiltAngle,
//                     // filter: isTargetActive ? "blur(0px)" : "blur(5px)",
//                     // opacity: isTargetActive ? 1 : 0.6,
//                     scale: isTargetActive ? 1 : 0.9,
//                     duration: animationDuration,
//                     ease: "power4.inOut"
//                 })
//                 .to(card, {
//                     rotation: 0,
//                     duration: 1.5,
//                     ease: "power4.out"
//                 }, "-=0.25");
//         });

//         prevIndexRef.current = activeIndex;

//         return () => clearTimeout(timer);
//     }, [activeIndex]);

//     return (
//         <section className="section projects" ref={sectionRef}>
//             <div className="container overflow-hidden">
//                 <div className="project-titles text-center">
//                     <h2 className="mb-[20px]">Our Projects</h2>
//                     <p className="text-18">A curated selection of work that reflects how we design, build, and deliver impactful digital experiences.</p>
//                 </div>

//                 <div className="projects-lists-wrapper ">
//                     <div className="projects-list flex mt-[50px] gap-[30px] w-max">
//                         {PROJECT_DATA.map((project, index) => (
//                             <ProjectCard
//                                 key={project.id}
//                                 ref={(el) => { cardRefs.current[index] = el; }}
//                                 project={project}
//                                 index={index}
//                                 isActive={index === settledIndex}
//                                 shouldLoad={sectionNear && Math.abs(index - activeIndex) <= 1}
//                                 onSetActive={handleSetActive}
//                             />
//                         ))}
//                     </div>
//                 </div>

//                 <div className="active-project-title-controller w-[1000px] mt-[30px] flex items-center justify-between">
//                     {/* <div className="active-project-name">
// 						<span className="h5 font-medium text-black">
// 							{PROJECT_DATA[settledIndex].serviceProvided}
// 						</span>
// 					</div> */}

//                     <div className="active-project-name flex flex-wrap gap-2">
//                         {PROJECT_DATA[settledIndex].servicesChip.split(",").map((chip, i) => (
//                             <span key={i} className="inline-block border border-[#ed0180] text-white font-semibold px-[14px] py-[6px] rounded-[18px] text-18">
//                                 {chip.trim()}
//                             </span>
//                         ))}
//                     </div>

//                     <div className="projects-controller w-max p-[2px] flex items-center gap-[6px] relative z-[10]" style={{ display: "flex" }}>
//                         <button className="hover:cursor-pointer hover:bg-white px-[14px] py-[6px] transform scale-x-[-1] leading-1 transition-all"
//                             type="button"
//                             aria-label="previous-button"
//                             onClick={handlePrev}
//                             disabled={activeIndex === 0}
//                             style={{ cursor: activeIndex === 0 ? "not-allowed" : "pointer", opacity: activeIndex === 0 ? 0.5 : 1 }}>
//                             <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                 <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
//                             </svg>
//                         </button>

//                         <button className="hover:cursor-pointer hover:bg-white px-[14px] py-[6px] leading-1 transition-all"
//                             type="button"
//                             aria-label="next-button"
//                             onClick={handleNext}
//                             disabled={activeIndex === PROJECT_DATA.length - 1}
//                             style={{ cursor: activeIndex === PROJECT_DATA.length - 1 ? "not-allowed" : "pointer", opacity: activeIndex === PROJECT_DATA.length - 1 ? 0.5 : 1 }}>
//                             <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//                                 <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
//                             </svg>

//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }

// interface ProjectCardProps { project: ProjectItem; index: number; isActive: boolean; shouldLoad: boolean; onSetActive: (index: number) => void; }

// const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(({ project, index, isActive, shouldLoad, onSetActive }, ref) => {
//     const videoRef = useRef<HTMLVideoElement>(null);
//     const [isVideoPlaying, setIsVideoPlaying] = useState(false);

//     const [armed, setArmed] = useState(false);
//     useEffect(() => { if (shouldLoad) setArmed(true); }, [shouldLoad]);

//     useEffect(() => {
//         const v = videoRef.current;
//         if (!v) return;
//         if (isActive && armed) {
//             v.play().then(() => setIsVideoPlaying(true)).catch(() => setIsVideoPlaying(false));
//         } else if (!isActive) {
//             v.pause();
//             v.currentTime = 0;
//             setIsVideoPlaying(false);
//         }
//     }, [isActive, armed]);

//     const handleClick = () => { onSetActive(index); };

//     return (
//         <div ref={ref} onClick={handleClick} className={`project-list w-[1000px] h-[550px] rounded-[20px] relative overflow-hidden flex-shrink-0 ${isActive ? "active" : ""}`}>
//             <video ref={videoRef} className="project-video w-full h-full object-cover" src={armed ? project.videoSrc : undefined} preload={armed ? "auto" : "none"} poster={project.thumbNail} loop muted playsInline />

//             <div className={`absolute left-[20px] bottom-[20px] flex flex-wrap gap-2 z-10 active-project-chip-wrapper transition-all duration-500 ease-in-out ${isActive ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none"}`}>
//                 {project.servicesChip.split(",").map((chip, i) => (
//                     <span key={i} className="project-section-name-chip bg-[#ed0180] text-white mix-blend-difference font-semibold px-[14px] py-[6px] rounded-[18px] text-18">
//                         {chip.trim()}
//                     </span>
//                 ))}
//             </div>
//         </div>
//     );
// });

// ProjectCard.displayName = "ProjectCard";






'use client'

import { useState, useRef, useEffect, forwardRef } from "react";
import gsap from "gsap";
import "./projects.css";

const CDN_URL = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev";
type ProjectItem = { id: string; title: string; servicesChip: string, serviceProvided: string; videoSrc: string; thumbNail: string; foreGroundColor: "black" | "white"; };

const PROJECT_DATA: ProjectItem[] = [
    { id: "proj-1", title: "Steamovap", servicesChip: "Website Design & Development", serviceProvided: "Website Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/steamovap-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/steamovap-project-tmbn.png`, foreGroundColor: "black" },
    { id: "proj-2", title: "DJK", servicesChip: "Website Design & Development", serviceProvided: "Website Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/djk-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/djk-project-tmbn.png`, foreGroundColor: "black" },
    { id: "proj-3", title: "DashCore", servicesChip: "SaaS Product Design & Development", serviceProvided: "SaaS Product Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/ra-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/ra-project-tmbn.png`, foreGroundColor: "white" },
    { id: "proj-4", title: "Mugoray", servicesChip: "Branding, Social Media Management, E-commerce Design & Development", serviceProvided: "Branding, Social Media Management, E-commerce Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/mugoray-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/mugoray-project-tmbn.png`, foreGroundColor: "white" },
    { id: "proj-5", title: "Cameriz", servicesChip: "E-commerce Design & Development", serviceProvided: "E-commerce Design & Development", videoSrc: `${CDN_URL}/images/homepage/projects/cameriz-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/cameriz-project-tmbn.png`, foreGroundColor: "black" },
    { id: "proj-6", title: "Lalita", servicesChip: "Branding & Social Media Management", serviceProvided: "Branding & Social Media Management", videoSrc: `${CDN_URL}/images/homepage/projects/lalita-project.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/lalita-project-tmbn.png`, foreGroundColor: "white" },
    { id: "proj-7", title: "A.U.T.O.B.O.T", servicesChip: "Book Design", serviceProvided: "Book Design", videoSrc: `${CDN_URL}/images/homepage/projects/autobot-project-full.mp4`, thumbNail: `${CDN_URL}/images/homepage/projects/autobot-project-tmbn.png`, foreGroundColor: "white" },
];

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);
    // Synced immediately to match the landing timing of the main card slide
    const [settledIndex, setSettledIndex] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);

    const sectionRef = useRef<HTMLElement>(null);
    const [sectionNear, setSectionNear] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setSectionNear(true); io.disconnect(); }
        }, { rootMargin: "400px 0px" });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const prevIndexRef = useRef<number>(0);

    const handleNext = () => { setDirection(1); setActiveIndex((prev) => Math.min(prev + 1, PROJECT_DATA.length - 1)); };
    const handlePrev = () => { setDirection(-1); setActiveIndex((prev) => Math.max(prev - 1, 0)); };

    const handleSetActive = (index: number) => { if (index === activeIndex) return; setDirection(index > activeIndex ? 1 : -1); setActiveIndex(index); };

    // GSAP Sliding, Tilting, and Filter Animation
    useEffect(() => {
        if (cardRefs.current.length === 0) return;

        const previousIndex = prevIndexRef.current;
        const isMovingForward = activeIndex >= previousIndex;

        const firstCard = cardRefs.current[0];
        if (!firstCard) return;

        const style = window.getComputedStyle(firstCard.parentElement!);
        const gap = parseFloat(style.gap) || 0;
        const cardWidth = firstCard.offsetWidth;
        const stepSize = cardWidth + gap;

        const targetX = -activeIndex * stepSize;
        const baseDelay = 0.08;

        // Update settledIndex right when the primary slide animation finishes (at 1 second duration)
        // This removes any lag so text/video switches instantly when the card snaps into place.
        const animationDuration = 1;
        const maxDelay = baseDelay + 0.15 + PROJECT_DATA.length * 0.08;

        const timer = setTimeout(() => {
            setSettledIndex(activeIndex);
        }, (baseDelay + animationDuration) * 1000);

        cardRefs.current.forEach((card, i) => {
            if (!card) return;

            let delay = baseDelay;

            if (isMovingForward) {
                if (i > previousIndex) { delay = baseDelay + 0.15 + (i - (previousIndex + 1)) * 0.08; }
            } else {
                if (i < previousIndex) { delay = baseDelay + 0.15 + (previousIndex - 1 - i) * 0.08; }
            }

            const tiltAngle = isMovingForward ? -5 : 5;
            const isTargetActive = i === activeIndex;

            gsap.killTweensOf(card);

            gsap.timeline({ delay })
                .to(card, {
                    x: targetX,
                    rotation: tiltAngle,
                    // filter: isTargetActive ? "blur(0px)" : "blur(5px)",
                    // opacity: isTargetActive ? 1 : 0.6,
                    scale: isTargetActive ? 1 : 0.9,
                    duration: animationDuration,
                    ease: "power4.inOut"
                })
                .to(card, {
                    rotation: 0,
                    duration: 1.5,
                    ease: "power4.out"
                }, "-=0.25");
        });

        prevIndexRef.current = activeIndex;

        return () => clearTimeout(timer);
    }, [activeIndex]);

    return (
        <section className="section projects" ref={sectionRef}>
            <div className="container overflow-hidden">
                <div className="project-titles text-center">
                    <h2 className="mb-[20px]">Our Projects</h2>
                    <p className="text-18">A curated selection of work that reflects how we design, build, and deliver impactful digital experiences.</p>
                </div>

                <div className="projects-lists-wrapper ">
                    <div className="projects-list flex mt-[50px] gap-[30px] w-max">
                        {PROJECT_DATA.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                ref={(el) => { cardRefs.current[index] = el; }}
                                project={project}
                                index={index}
                                isActive={index === settledIndex}
                                shouldPlay={index === settledIndex || index === settledIndex + 1}
                                shouldLoad={sectionNear && (Math.abs(index - activeIndex) <= 1 || index === settledIndex + 1)}
                                onSetActive={handleSetActive}
                            />
                        ))}
                    </div>
                </div>

                <div className="active-project-title-controller w-[1000px] mt-[30px] flex items-center justify-between">
                    {/* <div className="active-project-name">
						<span className="h5 font-medium text-black">
							{PROJECT_DATA[settledIndex].serviceProvided}
						</span>
					</div> */}

                    <div className="active-project-name flex flex-wrap gap-2">
                        {PROJECT_DATA[settledIndex].servicesChip.split(",").map((chip, i) => (
                            <span key={i} className="inline-block border border-[#ed0180] text-white font-semibold px-[14px] py-[6px] rounded-[18px] text-18">
                                {chip.trim()}
                            </span>
                        ))}
                    </div>

                    <div className="projects-controller w-max p-[2px] flex items-center gap-[6px] relative z-[10]" style={{ display: "flex" }}>
                        <button className="hover:cursor-pointer hover:bg-white px-[14px] py-[6px] transform scale-x-[-1] leading-1 transition-all"
                            type="button"
                            aria-label="previous-button"
                            onClick={handlePrev}
                            disabled={activeIndex === 0}
                            style={{ cursor: activeIndex === 0 ? "not-allowed" : "pointer", opacity: activeIndex === 0 ? 0.5 : 1 }}>
                            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
                            </svg>
                        </button>

                        <button className="hover:cursor-pointer hover:bg-white px-[14px] py-[6px] leading-1 transition-all"
                            type="button"
                            aria-label="next-button"
                            onClick={handleNext}
                            disabled={activeIndex === PROJECT_DATA.length - 1}
                            style={{ cursor: activeIndex === PROJECT_DATA.length - 1 ? "not-allowed" : "pointer", opacity: activeIndex === PROJECT_DATA.length - 1 ? 0.5 : 1 }}>
                            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="arrow-hover-fill" d="M10 12L8.6 10.55L12.15 7H0V5H12.15L8.6 1.45L10 0L16 6L10 12Z" fill="black" />
                            </svg>

                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

interface ProjectCardProps {
    project: ProjectItem;
    index: number;
    isActive: boolean;
    shouldPlay: boolean;
    shouldLoad: boolean;
    onSetActive: (index: number) => void;
}

const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(({ project, index, isActive, shouldPlay, shouldLoad, onSetActive }, ref) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    const [armed, setArmed] = useState(false);
    useEffect(() => { if (shouldLoad) setArmed(true); }, [shouldLoad]);

    useEffect(() => {
        const v = videoRef.current;
        if (!v) return;
        if (shouldPlay && armed) {
            v.play().then(() => setIsVideoPlaying(true)).catch(() => setIsVideoPlaying(false));
        } else if (!shouldPlay) {
            v.pause();
            v.currentTime = 0;
            setIsVideoPlaying(false);
        }
    }, [shouldPlay, armed]);

    const handleClick = () => { onSetActive(index); };

    return (
        <div ref={ref} onClick={handleClick} className={`project-list w-[1000px] h-[550px] rounded-[20px] relative overflow-hidden flex-shrink-0 ${isActive ? "active" : ""}`}>
            <video ref={videoRef} className="project-video w-full h-full object-cover" src={armed ? project.videoSrc : undefined} preload={armed ? "auto" : "none"} poster={project.thumbNail} loop muted playsInline />

            <div className={`absolute left-[20px] bottom-[20px] flex flex-wrap gap-2 z-10 active-project-chip-wrapper transition-all duration-500 ease-in-out ${isActive ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-2 pointer-events-none"}`}>
                {project.servicesChip.split(",").map((chip, i) => (
                    <span key={i} className="project-section-name-chip bg-[#ed0180] text-white mix-blend-difference font-semibold px-[14px] py-[6px] rounded-[18px] text-18">
                        {chip.trim()}
                    </span>
                ))}
            </div>
        </div>
    );
});

ProjectCard.displayName = "ProjectCard";