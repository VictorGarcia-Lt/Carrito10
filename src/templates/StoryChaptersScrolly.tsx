import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Product, StoryChapter } from '../../backend/models/Product';
import { FrameCanvasPlayer } from '../components/FrameCanvasPlayer';
import { api } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

interface ChapterBlockProps {
  chapter: StoryChapter;
  onCustomizeProduct: (product: Product) => void;
}

function ChapterBlock({ chapter, onCustomizeProduct }: ChapterBlockProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          setProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const linkedProduct = api.menu.getById(chapter.linkedProductId);

  const activeHighlight =
    chapter.highlights.find(
      (h) => progress >= h.progressStart && progress <= h.progressEnd
    ) ??
    (progress < chapter.highlights[0].progressStart
      ? chapter.highlights[0]
      : chapter.highlights[chapter.highlights.length - 1]);

  return (
    <article
      ref={sectionRef}
      data-cursor="SCROLL"
      className="relative h-[220vh] border-b border-[#1F1F23] bg-[#050505]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-10">
        {/* Background Canvas Sequence */}
        <div className="absolute inset-0 z-0">
          <FrameCanvasPlayer
            folder={chapter.framesFolder}
            totalFrames={chapter.totalFrames}
            progress={progress}
            sequenceLabel={`${chapter.chapterNumber} · ${chapter.title}`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/50 to-[#050505]/80"
          />
        </div>

        {/* Chapter Top Index */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-baseline justify-between px-6">
          <div className="flex items-center gap-4">
            <span className="font-mono-tabular text-xs font-medium tracking-[0.18em] text-[#F59E0B] uppercase">
              {chapter.chapterNumber}
            </span>
            <span aria-hidden="true" className="text-[#FDFBF7]/30">
              /
            </span>
            <span className="text-xs tracking-[0.14em] text-[#FDFBF7]/70 uppercase">
              {chapter.subtitle}
            </span>
          </div>

          <span className="font-mono-tabular text-xs text-[#FDFBF7]/50">
            {String(Math.round(progress * 100)).padStart(3, '0')}%
          </span>
        </div>

        {/* Middle Editorial Split */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.88] font-extrabold tracking-tight text-[#FDFBF7] uppercase text-balance">
              {chapter.title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#FDFBF7]/80">
              {chapter.description}
            </p>
          </div>

          {/* Synchronized Highlight Overlay */}
          <div className="lg:col-span-5">
            <div className="border border-[#1F1F23] bg-[#0E0E10]/90 p-6 backdrop-blur-md transition-opacity duration-300">
              <div className="mb-3 flex items-center justify-between text-xs tracking-[0.14em] uppercase">
                <span className="text-[#F59E0B] font-semibold">
                  {activeHighlight.kicker}
                </span>
                <span className="font-mono-tabular text-[#FDFBF7]/45">
                  Cuadro {String(Math.min(chapter.totalFrames, Math.max(1, Math.round(progress * chapter.totalFrames)))).padStart(3, '0')}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FDFBF7] uppercase text-balance">
                {activeHighlight.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#FDFBF7]/75">
                {activeHighlight.body}
              </p>

              {/* Step Progress Bar */}
              <div className="mt-5 grid grid-cols-3 gap-2">
                {chapter.highlights.map((item, idx) => {
                  const isActive = item.heading === activeHighlight.heading;
                  return (
                    <div
                      key={idx}
                      className={`h-0.5 transition-colors duration-200 ${
                        isActive ? 'bg-[#F59E0B]' : 'bg-[#1F1F23]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Chapter Action */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6">
          {linkedProduct ? (
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onCustomizeProduct(linkedProduct)}
                data-cursor="PERSONALIZAR"
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#F59E0B]/70 bg-[#0E0E10]/90 px-5 py-2.5 text-xs font-bold tracking-[0.1em] text-[#FDFBF7] uppercase transition-colors duration-150 hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#050505] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Personalizar {linkedProduct.name}</span>
              </button>
              <span className="font-mono-tabular text-sm font-semibold text-[#F59E0B]">
                {api.orders.formatCLP(linkedProduct.priceCLP)} CLP
              </span>
            </div>
          ) : (
            <div />
          )}
        </div>
      </div>
    </article>
  );
}

interface StoryChaptersScrollyProps {
  onCustomizeProduct: (product: Product) => void;
}

export function StoryChaptersScrolly({ onCustomizeProduct }: StoryChaptersScrollyProps) {
  const chapters = api.menu.getStoryChapters();

  return (
    <section id="capitulos" aria-label="La Ingeniería del Sabor">
      {/* Editorial Section Lead-in */}
      <div className="border-b border-[#1F1F23] bg-[#050505] py-20 px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#F59E0B] uppercase">
              Trilogía Nocturna
            </p>
            <h2 className="mt-2 font-display text-5xl sm:text-7xl font-extrabold tracking-tight text-[#FDFBF7] uppercase text-balance">
              La Ingeniería del Sabor
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#FDFBF7]/70">
            Tres preparaciones insignia construidas desde la física del calor, la frescura del corte diario y salsas emulsionadas en casa.
          </p>
        </div>
      </div>

      {chapters.map((chapter) => (
        <ChapterBlock
          key={chapter.id}
          chapter={chapter}
          onCustomizeProduct={onCustomizeProduct}
        />
      ))}
    </section>
  );
}
