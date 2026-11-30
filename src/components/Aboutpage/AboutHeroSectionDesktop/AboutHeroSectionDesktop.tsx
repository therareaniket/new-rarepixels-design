// "use client";

// import "./aboutHeroSectionDesktop.css"
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { useEffect, useRef, useState } from "react";

// if (typeof window !== "undefined") {
//     gsap.registerPlugin(ScrollTrigger);
// }

// export default function AboutHeroSectionDesktop() {
//     const videoRef = useRef<HTMLVideoElement | null>(null);
//     const [isPlaying, setIsPlaying] = useState(false);
//     const targetHeight = "15vh";
//     const [musicPause, setMusicPause] = useState("bottom -100px");

//     useEffect(() => { setMusicPause(window.innerWidth > 1024 ? "bottom bottom" : "bottom bottom");}, []);

//     useGSAP(() => {
//         ScrollTrigger.create({
//             trigger: ".about-hero-inner",
//             start: "top bottom",
//             end: musicPause,
//             onLeave: () => {
//                 videoRef.current?.pause();
//                 setIsPlaying(false);
//             },
//             // onEnterBack: () => {
//             //     if (isPlaying) {
//             //         videoRef.current?.play().catch(() => {});
//             //     }
//             // }, 
//         });

//         ScrollTrigger.create({
//             trigger: ".about-hero-inner",
//             start: "top bottom",
//             end: musicPause,
//             onLeave: () => {
//                 videoRef.current?.pause();
//             },
//             onLeaveBack: () => {
//                 videoRef.current?.pause();
//             },
//         });

//         gsap.fromTo(".abt-hero-video",
//             { height: "100vh" },
//             { 
//                 height: targetHeight,
//                 duration: 1,
//                 scrollTrigger: {
//                     trigger: ".about-hero-section-desktop",
//                     start: "top top",
//                     end: "top -1600px",
//                     scrub: true,
//                 }
//             }
//         );

//         // gsap.fromTo(".abt-hero-video",
//         //     { opacity: 1 },
//         //     { 
//         //         opacity: 0, 
//         //         duration: 1,
//         //         scrollTrigger: {
//         //             trigger: ".about-hero-section-desktop",
//         //             start: "top -300px",
//         //             end: () => (window.innerWidth < 480 ? "top -1050px" : window.innerWidth > 1199 ? "top -600px" : "top -900px"),
//         //             scrub: true,
//         //         }
//         //     }
//         // );

//         // gsap.fromTo(".about-hero-txt",
//         //     { "--bg-opacity": 1 },
//         //     { 
//         //         "--bg-opacity": 0,
//         //         duration: 1,
//         //         scrollTrigger: {
//         //             trigger: ".about-hero-section-desktop",
//         //             start: "top -300px",
//         //             end: () => (window.innerWidth < 480 ? "top -1050px" : window.innerWidth > 1199 ? "top -600px" : "top -900px"),
//         //             scrub: true,
//         //         }
//         //     }
//         // );
//     }, [isPlaying]);

//     const handleTogglePlay = () => {
//         if (videoRef.current) {
//             if (isPlaying) {
//                 videoRef.current.pause();
//                 setIsPlaying(false);
//             } else {
//                 videoRef.current.muted = false; // Enable audio
//                 videoRef.current.play().then(() => {
//                     setIsPlaying(true);
//                 }).catch((err) => {
//                     console.log("Playback failed:", err);
//                 });
//             }
//         }
//     };

//     return (
//         <section id="first-section" className="about-hero-section-desktop">
//             <div className="about-hero-inner">
//                 <div className="abt-hero-video" style={{ position: "relative" }}>
//                     {/* <video ref={videoRef} src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/rare-second-anniversary.mp4" playsInline loop onClick={handleTogglePlay} style={{ cursor: "pointer" }}></video> */}
//                     <video ref={videoRef} src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/about-hero-video.mp4" playsInline loop onClick={handleTogglePlay} style={{ cursor: "pointer" }}></video>

//                     {/* Center Play Button Overlay */}
//                     {!isPlaying && (
//                         <button onClick={handleTogglePlay} className="video-center-play-btn" >
//                             <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
//                                 <path d="M8 5v14l11-7z"/>
//                             </svg>
//                         </button>
//                     )}
//                 </div>

//                 <div className="about-text-vid-clip">
//                     <span className="h2 about-hero-txt">ABOUT US</span>
//                 </div>

//                 <div className="container">
//                     <div className="about-section section">
//                         <div className="container-sm">
//                             <div className="about-hero-section-title">
//                                 <h1 className="text-sb">The People, Purpose, and Principles Behind RarePixels.</h1>

//                                 <p className="text-18 text-rg">
//                                     <span>RarePixels is more than a creative agency. It&apos;s a collective of thinkers, creators, and problem-solvers united by a passion for meaningful work. Through collaboration, innovation, and a commitment to excellence, we help transform ideas into experiences that leave a lasting impression.</span>
//                                     <span>We believe that great work is built on strong partnerships, shared vision, and a genuine understanding of the people behind every brand. By bringing together diverse perspectives and expertise, we create solutions that are not only visually compelling but also purposeful, strategic, and designed to deliver long-term value.</span>
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }






















































"use client";

import "./aboutHeroSectionDesktop.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import { Renderer, Flowmap, Geometry, Texture, Program, Mesh, Vec2, Vec4 } from "ogl";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const VERTEX_SHADER = `
    attribute vec2 uv;
    attribute vec2 position;
    varying vec2 vUv;

    void main() {
        vUv = uv;
        gl_Position = vec4(position, 0.0, 1.0);
    }
`;

const FRAGMENT_SHADER = `
    precision highp float;
    precision highp int;

    uniform sampler2D tWater;
    uniform sampler2D tFlow;
    uniform float uTime;
    uniform vec4 res;
    varying vec2 vUv;

    void main() {
        vec3 flow = texture2D(tFlow, vUv).rgb;

        vec2 myUV = (vUv - vec2(0.5)) * res.zw + vec2(0.5);
        myUV -= flow.xy * (0.15 * 1.2);

        vec2 myUV2 = (vUv - vec2(0.5)) * res.zw + vec2(0.5);
        myUV2 -= flow.xy * (0.125 * 1.2);

        vec2 myUV3 = (vUv - vec2(0.5)) * res.zw + vec2(0.5);
        myUV3 -= flow.xy * (0.10 * 1.4);

        vec3 tex = texture2D(tWater, myUV).rgb;
        vec3 tex2 = texture2D(tWater, myUV2).rgb;
        vec3 tex3 = texture2D(tWater, myUV3).rgb;

        gl_FragColor = vec4(tex.r, tex2.g, tex3.b, 1.0);
    }
`;

export default function AboutHeroSectionDesktop() {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const textClipRef = useRef<HTMLDivElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const targetHeight = "15vh";
    const [musicPause, setMusicPause] = useState("bottom -100px");

    useEffect(() => {
        setMusicPause(window.innerWidth > 1024 ? "bottom bottom" : "bottom bottom");
    }, []);

    useGSAP(() => {
        ScrollTrigger.create({
            trigger: ".about-hero-inner",
            start: "top bottom",
            end: musicPause,
            onLeave: () => {
                videoRef.current?.pause();
                setIsPlaying(false);
            },
        });

        ScrollTrigger.create({
            trigger: ".about-hero-inner",
            start: "top bottom",
            end: musicPause,
            onLeave: () => {
                videoRef.current?.pause();
            },
            onLeaveBack: () => {
                videoRef.current?.pause();
            },
        });

        gsap.fromTo(
            ".abt-hero-video",
            { height: "100vh" },
            {
                height: targetHeight,
                duration: 1,
                scrollTrigger: {
                    trigger: ".about-hero-section-desktop",
                    start: "top top",
                    end: "top -1600px",
                    scrub: true,
                },
            }
        );
    }, [isPlaying]);

    // WebGL Flowmap Liquid Effect for "ABOUT US"
    useEffect(() => {
        const container = textClipRef.current;
        if (!container) return;

        const renderer = new Renderer({
            dpr: Math.min(window.devicePixelRatio || 1, 2),
        });
        const gl = renderer.gl;
        container.prepend(gl.canvas);

        let aspect = 1;
        let imgSize = [1000, 667]; // Updated dynamically once image loads
        const mouse = new Vec2(-1);
        const velocity = new Vec2();

        const flowmap = new Flowmap(gl, {
            falloff: 0.3,
            dissipation: 0.92,
            alpha: 0.5,
        });

        const geometry = new Geometry(gl, {
            position: {
                size: 2,
                data: new Float32Array([-1, -1, 3, -1, -1, 3]),
            },
            uv: {
                size: 2,
                data: new Float32Array([0, 0, 2, 0, 0, 2]),
            },
        });

        const texture = new Texture(gl, {
            minFilter: gl.LINEAR,
            magFilter: gl.LINEAR,
        });

        const program = new Program(gl, {
            vertex: VERTEX_SHADER,
            fragment: FRAGMENT_SHADER,
            uniforms: {
                uTime: { value: 0 },
                tWater: { value: texture },
                res: { value: new Vec4(1, 1, 1, 1) },
                tFlow: flowmap.uniform,
            },
        });

        const mesh = new Mesh(gl, { geometry, program });

        const resize = () => {
            const width = container.clientWidth || 1;
            const height = container.clientHeight || 1;

            renderer.setSize(width, height);
            aspect = width / height;

            const imageAspect = imgSize[1] / imgSize[0];
            let a1: number;
            let a2: number;

            if (height / width < imageAspect) {
                a1 = 1;
                a2 = height / width / imageAspect;
            } else {
                a1 = (width / height) * imageAspect;
                a2 = 1;
            }

            program.uniforms.res.value.set(width, height, a1, a2);
        };

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            texture.image = img;
            imgSize = [img.naturalWidth || 1000, img.naturalHeight || 667];
            resize();
        };
        img.src = "/images/glassy-neon.jpg";
        // img.src = "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/about-hero-thumbnail.png";

        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);
        window.addEventListener("resize", resize);

        let lastTime: number | undefined;
        const lastMouse = new Vec2();

        const updatePointer = (clientX: number, clientY: number) => {
            const rect = container.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;

            // Normalize to [0, 1] relative to the text container with Y flipped
            mouse.set(x / rect.width, 1.0 - y / rect.height);

            const now = performance.now();
            if (!lastTime) {
                lastTime = now;
                lastMouse.set(x, y);
            }

            const deltaX = x - lastMouse.x;
            const deltaY = y - lastMouse.y;
            lastMouse.set(x, y);

            const delta = Math.max(10.4, now - lastTime);
            lastTime = now;

            velocity.x = deltaX / delta;
            velocity.y = deltaY / delta;
            (velocity as Vec2 & { needsUpdate?: boolean }).needsUpdate = true;
        };

        const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
        const onMouseLeave = () => {
            mouse.set(-1);
            velocity.set(0);
            lastTime = undefined;
        };
        const onTouchStart = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                lastTime = undefined;
                updatePointer(e.touches[0].clientX, e.touches[0].clientY);
            }
        };
        const onTouchMove = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                updatePointer(e.touches[0].clientX, e.touches[0].clientY);
            }
        };

        container.addEventListener("mousemove", onMouseMove);
        container.addEventListener("mouseleave", onMouseLeave);
        container.addEventListener("touchstart", onTouchStart, { passive: true });
        container.addEventListener("touchmove", onTouchMove, { passive: true });

        let animationFrameId: number;
        const update = (t: number) => {
            animationFrameId = requestAnimationFrame(update);

            const vel = velocity as Vec2 & { needsUpdate?: boolean };
            if (!vel.needsUpdate) {
                mouse.set(-1);
                velocity.set(0);
            }
            vel.needsUpdate = false;

            flowmap.aspect = aspect;
            flowmap.mouse.copy(mouse);
            flowmap.velocity.lerp(velocity, velocity.len() ? 0.15 : 0.1);
            flowmap.update();

            program.uniforms.uTime.value = t * 0.01;
            renderer.render({ scene: mesh });
        };

        animationFrameId = requestAnimationFrame(update);

        return () => {
            cancelAnimationFrame(animationFrameId);
            resizeObserver.disconnect();
            window.removeEventListener("resize", resize);
            container.removeEventListener("mousemove", onMouseMove);
            container.removeEventListener("mouseleave", onMouseLeave);
            container.removeEventListener("touchstart", onTouchStart);
            container.removeEventListener("touchmove", onTouchMove);
            if (gl.canvas.parentNode === container) {
                container.removeChild(gl.canvas);
            }
            gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
    }, []);


    // WebGL Flowmap Liquid Effect with Video for "ABOUT US"
    // useEffect(() => {
    //     const container = textClipRef.current;
    //     if (!container) return;

    //     const renderer = new Renderer({
    //         dpr: Math.min(window.devicePixelRatio || 1, 2),
    //     });
    //     const gl = renderer.gl;
    //     container.prepend(gl.canvas);

    //     let aspect = 1;
    //     let videoSize = [1920, 1080];
    //     const mouse = new Vec2(-1);
    //     const velocity = new Vec2();

    //     const flowmap = new Flowmap(gl, {
    //         falloff: 0.3,
    //         dissipation: 0.92,
    //         alpha: 0.5,
    //     });

    //     const geometry = new Geometry(gl, {
    //         position: {
    //             size: 2,
    //             data: new Float32Array([-1, -1, 3, -1, -1, 3]),
    //         },
    //         uv: {
    //             size: 2,
    //             data: new Float32Array([0, 0, 2, 0, 0, 2]),
    //         },
    //     });

    //     const texture = new Texture(gl, {
    //         generateMipmaps: false,
    //         minFilter: gl.LINEAR,
    //         magFilter: gl.LINEAR,
    //     });

    //     const program = new Program(gl, {
    //         vertex: VERTEX_SHADER,
    //         fragment: FRAGMENT_SHADER,
    //         uniforms: {
    //             uTime: { value: 0 },
    //             tWater: { value: texture },
    //             res: { value: new Vec4(1, 1, 1, 1) },
    //             tFlow: flowmap.uniform,
    //         },
    //     });

    //     const mesh = new Mesh(gl, { geometry, program });

    //     const resize = () => {
    //         const width = container.clientWidth || 1;
    //         const height = container.clientHeight || 1;

    //         renderer.setSize(width, height);
    //         aspect = width / height;

    //         const videoAspect = videoSize[1] / videoSize[0];
    //         let a1: number;
    //         let a2: number;

    //         if (height / width < videoAspect) {
    //             a1 = 1;
    //             a2 = height / width / videoAspect;
    //         } else {
    //             a1 = (width / height) * videoAspect;
    //             a2 = 1;
    //         }

    //         program.uniforms.res.value.set(width, height, a1, a2);
    //     };

    //     // Off-DOM video element feeding frames into the WebGL texture
    //     const video = document.createElement("video");
    //     video.crossOrigin = "anonymous";
    //     video.muted = true;
    //     video.loop = true;
    //     video.playsInline = true;
    //     video.autoplay = true;
    //     video.preload = "auto";
    //     video.src =
    //         "https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/about-hero-video.mp4";

    //     const handleLoadedMetadata = () => {
    //         videoSize = [video.videoWidth || 1920, video.videoHeight || 1080];
    //         texture.image = video;
    //         resize();
    //         video.play().catch(() => {});
    //     };

    //     video.addEventListener("loadedmetadata", handleLoadedMetadata);

    //     resize();
    //     const resizeObserver = new ResizeObserver(resize);
    //     resizeObserver.observe(container);
    //     window.addEventListener("resize", resize);

    //     let lastTime: number | undefined;
    //     const lastMouse = new Vec2();

    //     const updatePointer = (clientX: number, clientY: number) => {
    //         const rect = container.getBoundingClientRect();
    //         const x = clientX - rect.left;
    //         const y = clientY - rect.top;

    //         mouse.set(x / rect.width, 1.0 - y / rect.height);

    //         const now = performance.now();
    //         if (!lastTime) {
    //             lastTime = now;
    //             lastMouse.set(x, y);
    //         }

    //         const deltaX = x - lastMouse.x;
    //         const deltaY = y - lastMouse.y;
    //         lastMouse.set(x, y);

    //         const delta = Math.max(10.4, now - lastTime);
    //         lastTime = now;

    //         velocity.x = deltaX / delta;
    //         velocity.y = deltaY / delta;
    //         (velocity as Vec2 & { needsUpdate?: boolean }).needsUpdate = true;
    //     };

    //     const onMouseMove = (e: MouseEvent) => updatePointer(e.clientX, e.clientY);
    //     const onMouseLeave = () => {
    //         mouse.set(-1);
    //         velocity.set(0);
    //         lastTime = undefined;
    //     };
    //     const onTouchStart = (e: TouchEvent) => {
    //         if (e.touches.length > 0) {
    //             lastTime = undefined;
    //             updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    //         }
    //     };
    //     const onTouchMove = (e: TouchEvent) => {
    //         if (e.touches.length > 0) {
    //             updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    //         }
    //     };

    //     container.addEventListener("mousemove", onMouseMove);
    //     container.addEventListener("mouseleave", onMouseLeave);
    //     container.addEventListener("touchstart", onTouchStart, { passive: true });
    //     container.addEventListener("touchmove", onTouchMove, { passive: true });

    //     let animationFrameId: number;
    //     const update = (t: number) => {
    //         animationFrameId = requestAnimationFrame(update);

    //         // Re-upload current video frame to WebGL once decoded
    //         if (video.readyState >= video.HAVE_CURRENT_DATA) {
    //             texture.needsUpdate = true;
    //         }

    //         const vel = velocity as Vec2 & { needsUpdate?: boolean };
    //         if (!vel.needsUpdate) {
    //             mouse.set(-1);
    //             velocity.set(0);
    //         }
    //         vel.needsUpdate = false;

    //         flowmap.aspect = aspect;
    //         flowmap.mouse.copy(mouse);
    //         flowmap.velocity.lerp(velocity, velocity.len() ? 0.15 : 0.1);
    //         flowmap.update();

    //         program.uniforms.uTime.value = t * 0.01;
    //         renderer.render({ scene: mesh });
    //     };

    //     animationFrameId = requestAnimationFrame(update);

    //     return () => {
    //         cancelAnimationFrame(animationFrameId);
    //         resizeObserver.disconnect();
    //         window.removeEventListener("resize", resize);
    //         container.removeEventListener("mousemove", onMouseMove);
    //         container.removeEventListener("mouseleave", onMouseLeave);
    //         container.removeEventListener("touchstart", onTouchStart);
    //         container.removeEventListener("touchmove", onTouchMove);
    //         video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    //         video.pause();
    //         video.removeAttribute("src");
    //         video.load();
    //         if (gl.canvas.parentNode === container) {
    //             container.removeChild(gl.canvas);
    //         }
    //         gl.getExtension("WEBGL_lose_context")?.loseContext();
    //     };
    // }, []);

    const handleTogglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
                setIsPlaying(false);
            } else {
                videoRef.current.muted = false;
                videoRef.current
                    .play()
                    .then(() => {
                        setIsPlaying(true);
                    })
                    .catch((err) => {
                        console.log("Playback failed:", err);
                    });
            }
        }
    };

    return (
        <section id="first-section" className="about-hero-section-desktop">
            <div className="about-hero-inner">
                <div className="abt-hero-video" style={{ position: "relative" }}>
                    <video
                        ref={videoRef}
                        src="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/about-hero-video.mp4"
                        poster="https://pub-ab3a45b6cf574e698e4911642d8b38de.r2.dev/images/aboutpage/about-hero/about-hero-thumbnail.png"
                        preload="none"
                        playsInline
                        loop
                        onClick={handleTogglePlay}
                        style={{ cursor: "pointer" }}
                    ></video>

                    {!isPlaying && (
                        <button onClick={handleTogglePlay} className="video-center-play-btn">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </button>
                    )}
                </div>

                <div ref={textClipRef} className="about-text-vid-clip">
                    <div className="about-text-mask">
                        <span className="h2 about-hero-txt">ABOUT US</span>
                    </div>
                </div>

                <div className="container">
                    <div className="about-section section">
                        <div className="container-sm">
                            <div className="about-hero-section-title">
                                <h1 className="text-sb">
                                    The People, Purpose, and Principles Behind RarePixels.
                                </h1>

                                <p className="text-18 text-rg">
                                    <span>
                                        RarePixels is more than a creative agency. It&apos;s a collective of
                                        thinkers, creators, and problem-solvers united by a passion for
                                        meaningful work. Through collaboration, innovation, and a commitment
                                        to excellence, we help transform ideas into experiences that leave a
                                        lasting impression.
                                    </span>
                                    <span>
                                        We believe that great work is built on strong partnerships, shared
                                        vision, and a genuine understanding of the people behind every brand.
                                        By bringing together diverse perspectives and expertise, we create
                                        solutions that are not only visually compelling but also purposeful,
                                        strategic, and designed to deliver long-term value.
                                    </span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}