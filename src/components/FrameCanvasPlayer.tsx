import { useEffect, useRef, useState } from 'react';

interface FramePattern {
  prefix: string;
  digits: number;
  startIndex: number;
  ext: string;
}

const CANDIDATE_PATTERNS: FramePattern[] = [
  { prefix: 'frame_', digits: 4, startIndex: 1, ext: 'webp' },
  { prefix: 'frame-', digits: 3, startIndex: 1, ext: 'webp' },
  { prefix: 'frame_', digits: 3, startIndex: 1, ext: 'webp' },
  { prefix: 'frame-', digits: 4, startIndex: 1, ext: 'webp' },
  { prefix: 'frame_', digits: 4, startIndex: 0, ext: 'webp' },
  { prefix: 'frame-', digits: 3, startIndex: 0, ext: 'webp' },
  { prefix: '', digits: 4, startIndex: 1, ext: 'webp' },
  { prefix: '', digits: 3, startIndex: 1, ext: 'webp' },
];

function buildFrameUrl(folder: string, pattern: FramePattern, frameOffset: number): string {
  const normalizedFolder = folder.endsWith('/') ? folder : `${folder}/`;
  const frameNumber = pattern.startIndex + frameOffset;
  const padded = String(frameNumber).padStart(pattern.digits, '0');
  return `${normalizedFolder}${pattern.prefix}${padded}.${pattern.ext}`;
}

export interface FrameCanvasPlayerProps {
  folder: string;
  totalFrames: number;
  progress: number;
  sequenceLabel?: string;
  className?: string;
}

export function FrameCanvasPlayer({
  folder,
  totalFrames,
  progress,
  sequenceLabel,
  className = '',
}: FrameCanvasPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<Array<HTMLImageElement | null>>([]);
  const lastDrawnFrameRef = useRef<number>(-1);

  const [loadedCount, setLoadedCount] = useState(0);
  const [sequenceAvailable, setSequenceAvailable] = useState<boolean | null>(null);
  const [hasFirstFrame, setHasFirstFrame] = useState(false);

  // Clamp progress cleanly between 0 and 1
  const clampedProgress = Math.min(1, Math.max(0, progress));
  const currentFrameIndex = Math.min(
    totalFrames - 1,
    Math.max(0, Math.round(clampedProgress * (totalFrames - 1)))
  );

  // Detect filename pattern and preload sequence
  useEffect(() => {
    let cancelled = false;
    framesRef.current = new Array(totalFrames).fill(null);
    lastDrawnFrameRef.current = -1;
    setLoadedCount(0);
    setHasFirstFrame(false);
    setSequenceAvailable(null);

    async function detectAndLoad() {
      let matchedPattern: FramePattern | null = null;

      for (const candidate of CANDIDATE_PATTERNS) {
        if (cancelled) return;
        const probeUrl = buildFrameUrl(folder, candidate, 0);
        try {
          const response = await fetch(probeUrl, { method: 'HEAD' });
          const contentType = response.headers.get('content-type') || '';
          if (response.ok && contentType.startsWith('image/')) {
            matchedPattern = candidate;
            break;
          }
        } catch {
          // Probe next pattern
        }
      }

      if (cancelled) return;

      if (!matchedPattern) {
        setSequenceAvailable(false);
        return;
      }

      setSequenceAvailable(true);

      const loadSingle = (index: number, pattern: FramePattern) =>
        new Promise<void>((resolve) => {
          if (cancelled) {
            resolve();
            return;
          }
          const img = new Image();
          img.decoding = 'async';
          img.onload = () => {
            if (!cancelled) {
              framesRef.current[index] = img;
              setLoadedCount((prev) => prev + 1);
              if (index === 0) {
                setHasFirstFrame(true);
              }
            }
            resolve();
          };
          img.onerror = () => {
            resolve();
          };
          img.src = buildFrameUrl(folder, pattern, index);
        });

      // Load frame 0 immediately for instant first paint, then batch preload remaining frames
      await loadSingle(0, matchedPattern);

      const batchSize = 12;
      for (let start = 1; start < totalFrames; start += batchSize) {
        if (cancelled) return;
        const batch: Promise<void>[] = [];
        for (let i = start; i < Math.min(totalFrames, start + batchSize); i++) {
          batch.push(loadSingle(i, matchedPattern));
        }
        await Promise.all(batch);
      }
    }

    detectAndLoad();

    return () => {
      cancelled = true;
    };
  }, [folder, totalFrames]);

  // Draw current frame to HD canvas using object-fit: cover projection
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = Math.round(rect.width * dpr);
      const targetHeight = Math.round(rect.height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      // Pure #050505 base without procedural particles or filler shapes
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Find exact frame or closest loaded previous frame
      let img = framesRef.current[currentFrameIndex];
      if (!img) {
        for (let offset = currentFrameIndex - 1; offset >= 0; offset--) {
          if (framesRef.current[offset]) {
            img = framesRef.current[offset];
            break;
          }
        }
      }

      if (img && img.complete && img.naturalWidth > 0) {
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = canvas.width / canvas.height;

        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (imgAspect > canvasAspect) {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgAspect;
          offsetX = (canvas.width - drawWidth) / 2;
        } else {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgAspect;
          offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        lastDrawnFrameRef.current = currentFrameIndex;
      }
    };

    const rafId = window.requestAnimationFrame(drawFrame);

    const handleResize = () => {
      window.requestAnimationFrame(drawFrame);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [currentFrameIndex, loadedCount, hasFirstFrame]);

  const loadPercentage = Math.round((loadedCount / totalFrames) * 100);
  const isWaiting = sequenceAvailable === null || (sequenceAvailable && !hasFirstFrame);
  const frameDisplay = String(currentFrameIndex + 1).padStart(3, '0');
  const totalDisplay = String(totalFrames).padStart(3, '0');

  return (
    <div className={`relative h-full w-full bg-[#050505] ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label={sequenceLabel ? `Secuencia visual ${sequenceLabel}` : 'Secuencia de cuadros'}
        className="block h-full w-full"
      />

      {/* Subtle loading / standby indicator on pure #050505 without procedural canvas drawings */}
      {(isWaiting || sequenceAvailable === false) && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#050505]">
          <div className="flex flex-col items-center gap-3 text-center px-6">
            <div className="h-[1px] w-32 overflow-hidden bg-[#1F1F23]">
              <div
                className="h-full bg-[#F59E0B] transition-all duration-300"
                style={{
                  width:
                    sequenceAvailable === false
                      ? `${Math.max(8, Math.round(clampedProgress * 100))}%`
                      : `${Math.max(12, loadPercentage)}%`,
                }}
              />
            </div>
            <p className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#FDFBF7]/45 uppercase">
              {sequenceAvailable === false
                ? `${sequenceLabel || 'Secuencia'} · Cuadro ${frameDisplay} / ${totalDisplay}`
                : `Cargando secuencia · ${loadPercentage}%`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
