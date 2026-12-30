import { useEffect, useRef, useState } from 'react';

// Put any number of videos in src/assets/videos (or src/assets/video). Any file name works.
const files = import.meta.glob('/src/assets/{videos,video}/*.{mp4,webm,mov,MP4,MOV}', {
  eager: true, query: '?url', import: 'default',
});

export const videos = Object.keys(files).sort().map((path) => ({
  name: path.split('/').pop().replace(/\.\w+$/, '').toLowerCase(),
  url: files[path],
}));

/** Videos whose names start with the prefix, otherwise all videos. */
export const videosFor = (prefix) => {
  const chosen = videos.filter((v) => v.name.startsWith(prefix));
  return (chosen.length ? chosen : videos).map((v) => v.url);
};

/**
 * Silent background video. Plays only while on screen, and moves to the next video when one ends.
 * With no videos, it shows a slowly moving photo instead.
 */
export function BackgroundVideo({ poster, start = 0, list = videos.map((v) => v.url), className = '' }) {
  const box = useRef(null);
  const player = useRef(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(start);
  const src = list.length ? list[step % list.length] : undefined;

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '120px' });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    video.muted = true;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (visible && !still) video.play().catch(() => {});
    else video.pause();
  }, [visible, src]);

  return (
    <div className={`bg-video ${className}`} ref={box} aria-hidden="true">
      <img src={poster} alt="" loading="lazy" />
      {src && visible && (
        <video key={src} ref={player} src={src} muted playsInline preload="auto" loop={list.length === 1}
          onEnded={() => setStep((s) => s + 1)} onError={(e) => { e.currentTarget.style.display = 'none'; }} />
      )}
    </div>
  );
}