'use client';

import { useRef, useState } from 'react';
import './servicesvideosection.css';
import { ServicesVideoSectionData } from '@/types/service';


interface ServicesVideoProps {
  data: ServicesVideoSectionData;
}

const ServicesVideoSection = ({ data }: ServicesVideoProps ) => {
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
        <section className="section relative services-video-section overflow-hidden">
			<div className="journey-marker marker-video" aria-hidden="true" />
            <div className="container">
                <div className="ui-ux-project-wrapper flex items-center justify-between">
                    <div className="ui-ux-project-left relative z-[10] w-[400px] flex flex-col gap-[20px]">
                        <h2 className='font-semibold' style={{ color: data.title }}>{data.title}</h2>
                        <p className="text-18 font-normal" style={{ color: data.textColor }}>
                            {data.description}
                        </p>
                    </div>

                    <div className="ui-ux-wireframe-video w-[1080px] h-[650px] rounded-[20px] relative z-[10] overflow-hidden" style={{ position: "relative" }} >
                        <video
                            ref={videoRef}
                            className="w-[100%] h-[100%] object-cover"
                            // src="/services-detail/ui-ux-wireframe-video.mp4"
                            // src="/services-detail/ui-ux-wireframe.mp4"
                            src={data.videoUrl}
                            // poster="/services-detail/ui-ux-project-thumbnail.webp"
                            // poster="/services-detail/ui-ux-thumbnail.webp"
                            poster={data.thumbnailUrl}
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

export default ServicesVideoSection;