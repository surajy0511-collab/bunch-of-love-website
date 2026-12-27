import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { asset } from '../lib/utils';

const quote = 'Its not just flowers, its a feeling';

export function WaterFlowSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();

  return (
    <section
      ref={sectionRef}
      aria-label="A quiet moment by the water"
      className="relative isolate flex min-h-[320px] items-center justify-center overflow-hidden bg-[#10150f] sm:aspect-[12/5] sm:min-h-0"
    >
      <video
        aria-hidden="true"
        autoPlay
        className="absolute inset-0 h-full w-full object-cover"
        loop
        muted
        playsInline
        poster={asset('images/hero/water-flow-poster.jpg')}
        preload="metadata"
      >
        <source src={asset('videos/homepage-water-flow.mp4')} type="video/mp4" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
      <h2
        className="relative z-10 mx-5 w-full max-w-[1400px] text-center text-white drop-shadow-lg sm:mx-8"
      >
        <span className="sr-only">{quote}</span>
        <svg aria-hidden="true" className="block h-auto w-full" viewBox="0 0 1600 200">
          <defs>
            <mask id="handwriting-reveal" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="200">
              <rect x="0" y="0" width="1600" height="200" fill="black" />
              <motion.rect
                x="0"
                y="0"
                height="200"
                fill="white"
                initial={{ width: reduceMotion ? 1600 : 0 }}
                animate={{ width: reduceMotion || isInView ? 1600 : 0 }}
                transition={
                  reduceMotion || !isInView
                    ? { duration: 0 }
                    : { duration: 5, ease: 'linear', repeat: Infinity, repeatDelay: 3 }
                }
              />
            </mask>
          </defs>
          <text
            x="800"
            y="140"
            textAnchor="middle"
            fill="white"
            fontFamily="Great Vibes, cursive"
            fontSize="112"
            fontWeight="500"
            mask="url(#handwriting-reveal)"
          >
            {quote}
          </text>
        </svg>
      </h2>
    </section>
  );
}
