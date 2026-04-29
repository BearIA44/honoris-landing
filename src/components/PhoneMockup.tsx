import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Static iPhone mockup with subtle springy 3D tilt that follows the cursor.
// Kept self-contained: scoped class names live inside the <style> tag.

const PHONE_STYLES = `
  .ph-bezel {
    background-color: #111;
    box-shadow:
      inset 0 0 0 2px #52525B,
      inset 0 0 0 7px #000,
      0 35px 70px -10px rgba(10, 15, 31, 0.32),
      0 12px 24px -6px rgba(10, 15, 31, 0.18);
    transform-style: preserve-3d;
  }

  .ph-hardware-btn {
    background: linear-gradient(90deg, #404040 0%, #171717 100%);
    box-shadow:
      -2px 0 5px rgba(0,0,0,0.6),
      inset -1px 0 1px rgba(255,255,255,0.15),
      inset 1px 0 2px rgba(0,0,0,0.8);
    border-left: 1px solid rgba(255,255,255,0.05);
  }

  .ph-screen-glare {
    background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }

  .ph-widget-depth {
    background: linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%);
    box-shadow:
      0 10px 20px rgba(0,0,0,0.3),
      inset 0 1px 1px rgba(255,255,255,0.05),
      inset 0 -1px 1px rgba(0,0,0,0.5);
    border: 1px solid rgba(255,255,255,0.03);
  }

  .ph-floating-badge {
    background: linear-gradient(135deg, rgba(20, 24, 42, 0.85) 0%, rgba(10, 15, 31, 0.82) 100%);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.08),
      0 25px 50px -12px rgba(10, 15, 31, 0.35),
      inset 0 1px 1px rgba(255,255,255,0.18),
      inset 0 -1px 1px rgba(0,0,0,0.4);
  }

  .ph-progress-ring {
    transform: rotate(-90deg);
    transform-origin: center;
    stroke-dasharray: 402;
    stroke-dashoffset: 60;
    stroke-linecap: round;
  }
`;

interface PhoneMockupProps {
  metricValue?: number;
  metricSuffix?: string;
  metricLabel?: string;
}

export default function PhoneMockup({
  metricValue = 15,
  metricSuffix = '%',
  metricLabel = 'Revenus retrouvés',
}: PhoneMockupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const sx = useSpring(mvX, { stiffness: 80, damping: 22, mass: 0.6 });
  const sy = useSpring(mvY, { stiffness: 80, damping: 22, mass: 0.6 });
  const rotateY = useTransform(sx, [-1, 1], [-7, 7]);
  const rotateX = useTransform(sy, [-1, 1], [6, -6]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const node = containerRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (window.innerWidth / 2);
      const dy = (e.clientY - cy) / (window.innerHeight / 2);
      mvX.set(Math.max(-1, Math.min(1, dx)));
      mvY.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mvX, mvY]);

  return (
    <div
      ref={containerRef}
      className="relative w-full flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      <style dangerouslySetInnerHTML={{ __html: PHONE_STYLES }} />

      <div className="relative flex items-center justify-center scale-[0.78] sm:scale-90 lg:scale-100">
        {/* iPhone bezel */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="ph-bezel relative w-[280px] h-[580px] rounded-[3rem] flex flex-col will-change-transform"
        >
          {/* Hardware buttons */}
          <div
            className="ph-hardware-btn absolute top-[120px] -left-[3px] w-[3px] h-[25px] rounded-l-md z-0"
            aria-hidden="true"
          />
          <div
            className="ph-hardware-btn absolute top-[160px] -left-[3px] w-[3px] h-[45px] rounded-l-md z-0"
            aria-hidden="true"
          />
          <div
            className="ph-hardware-btn absolute top-[220px] -left-[3px] w-[3px] h-[45px] rounded-l-md z-0"
            aria-hidden="true"
          />
          <div
            className="ph-hardware-btn absolute top-[170px] -right-[3px] w-[3px] h-[70px] rounded-r-md z-0 scale-x-[-1]"
            aria-hidden="true"
          />

          {/* Inner screen */}
          <div className="absolute inset-[7px] bg-[#050914] rounded-[2.5rem] overflow-hidden shadow-[inset_0_0_15px_rgba(0,0,0,1)] text-white z-10">
            <div
              className="ph-screen-glare absolute inset-0 z-40 pointer-events-none"
              aria-hidden="true"
            />

            {/* Dynamic island */}
            <div className="absolute top-[5px] left-1/2 -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-50 flex items-center justify-end px-3 shadow-[inset_0_-1px_2px_rgba(255,255,255,0.1)]">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-light shadow-[0_0_8px_rgba(129,140,248,0.85)] animate-pulse" />
            </div>

            <div className="relative w-full h-full pt-12 px-5 pb-8 flex flex-col">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">
                    Aujourd'hui
                  </span>
                  <span className="font-serif text-xl font-bold tracking-tight text-white drop-shadow-md">
                    Dossiers
                  </span>
                </div>
                <div className="w-9 h-9 rounded-full bg-white/5 text-white/80 flex items-center justify-center font-bold text-sm border border-white/10 shadow-lg shadow-black/50">
                  ME
                </div>
              </div>

              {/* Progress ring */}
              <div className="relative w-44 h-44 mx-auto flex items-center justify-center mb-8 drop-shadow-[0_15px_25px_rgba(0,0,0,0.7)]">
                <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
                  <circle
                    cx="88"
                    cy="88"
                    r="64"
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="12"
                  />
                  <circle
                    className="ph-progress-ring"
                    cx="88"
                    cy="88"
                    r="64"
                    fill="none"
                    stroke="#818CF8"
                    strokeWidth="12"
                  />
                </svg>
                <div className="text-center z-10 flex flex-col items-center">
                  <div className="flex items-baseline">
                    <span className="font-serif text-4xl font-extrabold tracking-tight text-white">
                      {metricValue}
                    </span>
                    <span className="font-serif text-2xl font-bold text-accent-light ml-0.5">
                      {metricSuffix}
                    </span>
                  </div>
                  <span className="text-[8px] text-white/45 uppercase tracking-[0.1em] font-bold mt-0.5">
                    {metricLabel}
                  </span>
                </div>
              </div>

              {/* Activity rows */}
              <div className="space-y-3">
                <div className="ph-widget-depth rounded-2xl p-3 flex items-center">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/25 to-accent/5 flex items-center justify-center mr-3 border border-accent/30 shadow-inner">
                    <svg
                      className="w-4 h-4 text-accent-light drop-shadow-md"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-24 bg-white/70 rounded-full mb-2 shadow-inner" />
                    <div className="h-1.5 w-14 bg-white/30 rounded-full shadow-inner" />
                  </div>
                  <span className="font-serif text-xs font-bold text-accent-light ml-2">42min</span>
                </div>
                <div className="ph-widget-depth rounded-2xl p-3 flex items-center">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/25 to-emerald-700/5 flex items-center justify-center mr-3 border border-emerald-300/30 shadow-inner">
                    <svg
                      className="w-4 h-4 text-emerald-300 drop-shadow-md"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-20 bg-white/70 rounded-full mb-2 shadow-inner" />
                    <div className="h-1.5 w-28 bg-white/30 rounded-full shadow-inner" />
                  </div>
                  <span className="font-serif text-xs font-bold text-emerald-300 ml-2">
                    1h08
                  </span>
                </div>
              </div>

              {/* Home indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-white/20 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        </motion.div>

        {/* Floating badges */}
        <div className="ph-floating-badge absolute flex top-6 -left-12 lg:-left-20 rounded-2xl p-3 lg:p-4 items-center gap-3 z-30">
          <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gradient-to-b from-accent/30 to-accent/5 flex items-center justify-center border border-accent/40 shadow-inner shrink-0">
            <svg
              className="w-4 h-4 lg:w-5 lg:h-5 text-accent-light drop-shadow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="text-white text-xs lg:text-sm font-bold tracking-tight">
              +6h captées
            </p>
            <p className="text-white/55 text-[10px] lg:text-xs font-medium">
              cette semaine
            </p>
          </div>
        </div>

        <div className="ph-floating-badge absolute flex bottom-16 -right-10 lg:-right-16 rounded-2xl p-3 lg:p-4 items-center gap-3 z-30">
          <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-gradient-to-b from-emerald-400/30 to-emerald-700/5 flex items-center justify-center border border-emerald-300/40 shadow-inner shrink-0">
            <svg
              className="w-4 h-4 lg:w-5 lg:h-5 text-emerald-300 drop-shadow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <p className="text-white text-xs lg:text-sm font-bold tracking-tight">
              Relevé validé
            </p>
            <p className="text-white/55 text-[10px] lg:text-xs font-medium">
              Prêt à facturer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
