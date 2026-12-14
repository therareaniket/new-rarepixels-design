'use client';

import { useRef, useState } from 'react';
import './uiuxprojectsection.css';

const UiUxProjectSection = () => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const handleTogglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (isPlaying) {
            video.pause();
            setIsPlaying(false);
        } else {
            video.muted = false;
            video
                .play()
                .then(() => {
                    setIsPlaying(true);
                })
                .catch((err) => {
                    console.log("Playback failed:", err);
                });
        }
    };

    return (
        <section className="section">
            <div className="container">
                <div className="ui-ux-project-wrapper flex items-center justify-between">
                    <div className="ui-ux-project-left w-[400px] flex flex-col gap-[20px]">
                        <h2 className='font-semibold'>From First Sketch to Final Screen</h2>
                        <p className="text-18 font-normal">
                            Every great digital product starts with understanding the problem. From early research and wireframes to visual design and final interactions, we bring every detail together to create an experience that feels intuitive, looks purposeful and works the way people expect. Here&apos;s a closer look at how we turn ideas into meaningful digital experiences.
                        </p>
                    </div>

                    <div
                        className="ui-ux-wireframe-video w-[1080px] h-[650px] rounded-[20px] overflow-hidden"
                        style={{ position: "relative" }}
                    >
                        <video
                            ref={videoRef}
                            className="w-[100%] h-[100%] object-cover"
                            // src="/services-detail/ui-ux-wireframe-video.mp4"
                            src="/services-detail/ui-ux-wireframe.mp4"
                            // poster="/services-detail/ui-ux-project-thumbnail.webp"
                            poster="/services-detail/ui-ux-thumbnail.webp"
                            preload="none"
                            playsInline
                            loop
                            onClick={handleTogglePlay}
                            style={{ cursor: "pointer" }}
                        />

                        {!isPlaying && (
                            <button
                                type="button"
                                aria-label="Play video"
                                onClick={handleTogglePlay}
                                className="video-center-play-btn"
                            >
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UiUxProjectSection;