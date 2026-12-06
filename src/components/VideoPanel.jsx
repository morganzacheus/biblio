import {useState, useEffect, useRef } from "react";
function VideoPanel({ src, aspectRatio, description }) {
const videoRef = useRef(null);
const [isPlaying, setIsPlaying] = useState(false);
const [isManuallyPaused, setIsManuallyPaused] = useState(false);  
useEffect(() => {
  const video = videoRef.current;

  if (!video) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (
        entry.isIntersecting &&
        !isManuallyPaused &&
        !reducedMotion.matches
      ) {
        video.play().catch(() => {
          setIsPlaying(false);
        });
      } else {
        video.pause();
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(video);

  return () => {
    observer.disconnect();
    video.pause();
  };
}, [isManuallyPaused]);    
return (
    <div
      className="w-full overflow-hidden rounded-xl bg-[#56392F]"
      style={{ aspectRatio: aspectRatio }}
    >
      <video
        ref={videoRef}
        src={src}
        aria-label={description}
        className="w-full h-full object-contain"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}

export default VideoPanel;