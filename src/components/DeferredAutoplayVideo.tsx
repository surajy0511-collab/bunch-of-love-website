import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface Props {
  src: string;
  poster: string;
  className?: string;
  ariaLabel?: string;
  ariaHidden?: boolean;
  testId?: string;
}

export function DeferredAutoplayVideo({ src, poster, className = '', ariaLabel, ariaHidden, testId }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      setIsVisible(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );
    const playbackObserver = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });

    preloadObserver.observe(video);
    playbackObserver.observe(video);
    return () => {
      preloadObserver.disconnect();
      playbackObserver.disconnect();
    };
  }, [reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!shouldLoad || !isVisible || reduceMotion) {
      video.pause();
      return;
    }

    void video.play().catch((error: unknown) => {
      if (error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'AbortError')) return;
      console.error('Unable to autoplay video.', error);
    });
  }, [isVisible, reduceMotion, shouldLoad]);

  return (
    <video
      ref={videoRef}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      className={className}
      data-testid={testId}
      loop
      muted
      playsInline
      poster={poster}
      preload={shouldLoad ? 'metadata' : 'none'}
      src={shouldLoad ? src : undefined}
    />
  );
}
