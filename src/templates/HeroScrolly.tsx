import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FrameCanvasPlayer } from '../components/FrameCanvasPlayer';
import { api } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollyProps {
  onExploreMenu: () => void;
}

export function HeroScrolly({ onExploreMenu }: HeroScrollyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scheduleStatus = api.spot.getOpenStatus();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          setScrollProgress(self.progress);

          if (!reducedMotion && topLineRef.current && bottomLineRef.current) {
            const shift = (self.progress - 0.15) * 26;
            gsap.set(topLineRef.current, { xPercent: -shift });
            gsap.set(bottomLineRef.current, { xPercent: shift });
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      data-cursor="SCROLL"
      className="relative h-[350vh] bg-[#050505]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8">
        {/* Background HD Frame Sequence */}
        <div className="absolute inset-0 z-0">
          <FrameCanvasPlayer
            folder="/frames/frames-burger-hero/"
            totalFrames={120}
            progress={scrollProgress}
            sequenceLabel="Explosión Smash"
          />
          {/* Subtle measured contrast scrim for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-transparent to-[#050505]/90"
          />
        </div>

        {/* Top Editorial Meta Row (unboxed typography, zero pill spam) */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-4">
          <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#FDFBF7]/90 uppercase">
            <span
              aria-hidden="true"
              className={`inline-block h-2 w-2 rounded-full ${
                scheduleStatus.isOpen ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
              }`}
            />
            <span>{scheduleStatus.label}</span>
            <span aria-hidden="true" className="text-[#FDFBF7]/40">
              ·
            </span>
            <span className="font-mono-tabular text-[#F59E0B]">
              {scheduleStatus.hoursLabel}
            </span>
          </div>

          <p className="hidden sm:block text-xs tracking-[0.14em] text-[#FDFBF7]/60 uppercase">
            Barrio Italia · Santiago, Chile
          </p>
        </div>

        {/* Crossing Giant Display Typography with mix-blend-difference */}
        <div className="relative z-10 flex flex-col justify-center overflow-hidden py-4 select-none mix-blend-difference">
          <div
            ref={topLineRef}
            className="will-change-transform px-4 sm:px-8"
          >
            <h1 className="font-display text-[17vw] sm:text-[13.5vw] leading-[0.82] font-extrabold tracking-[-0.03em] text-[#FDFBF7] uppercase whitespace-nowrap">
              CARRITO 10
            </h1>
          </div>

          <div
            ref={bottomLineRef}
            className="will-change-transform px-4 sm:px-8 self-end text-right"
          >
            <p className="font-display text-[12vw] sm:text-[9.5vw] leading-[0.86] font-extrabold tracking-[-0.02em] text-[#F59E0B] uppercase whitespace-nowrap">
              CULTURA CALLEJERA
            </p>
          </div>
        </div>

        {/* Bottom Editorial Proposition & Primary CTA */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-end">
          <div className="max-w-md space-y-2">
            <p className="text-sm sm:text-base leading-relaxed text-[#FDFBF7]/85">
              Plancha de hierro a 240°C, pan brioche sellado al momento y completos de autor servidos hasta las dos de la madrugada.
            </p>
            <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#FDFBF7]/55 uppercase">
              <span>Progreso explosión</span>
              <span aria-hidden="true">/</span>
              <span>{Math.round(scrollProgress * 100)}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreMenu}
            data-cursor="PEDIR"
            className="group inline-flex min-h-[48px] items-center gap-3 border border-[#F59E0B] bg-[#F59E0B] px-6 py-3 text-sm font-bold tracking-[0.08em] text-[#050505] uppercase transition-transform duration-150 hover:bg-[#fbbf24] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF7]"
          >
            <span>Explorar el Menú</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
