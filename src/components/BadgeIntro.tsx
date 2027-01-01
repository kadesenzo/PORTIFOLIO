import {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {ArrowDown} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {PortraitFrame} from './PortraitFrame';

interface BadgeIntroProps {
  isOpen: boolean;
  photoUrl: string | null;
  onFinish: (shouldAutoScroll: boolean) => void;
}

const INTRO_DURATION_MS = 3200;

export function BadgeIntro({isOpen, photoUrl, onFinish}: BadgeIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const finishedRef = useRef(false);

  // Subtle 3D tilt driven by pointer position on the badge
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, {stiffness: 180, damping: 22});
  const smoothY = useSpring(pointerY, {stiffness: 180, damping: 22});
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const finishOnce = (autoScroll: boolean) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onFinish(autoScroll);
  };

  useEffect(() => {
    if (!isOpen) {
      finishedRef.current = false;
      setProgress(0);
      return;
    }

    finishedRef.current = false;
    setProgress(0);

    const startTime = performance.now();
    const duration = prefersReducedMotion ? 1100 : INTRO_DURATION_MS;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(1, elapsed / duration);
      setProgress(pct);
      if (pct >= 1) {
        finishOnce(true);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishOnce(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Apresentação de ${PROFILE.fullName}`}
          initial={{opacity: 1}}
          exit={{opacity: 0, y: -32}}
          transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-liquid-canvas px-4"
        >
          {/* Ambient optical refraction spheres behind glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[12%] left-[18%] h-72 w-72 rounded-full bg-rose-mist/55 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[15%] bottom-[14%] h-80 w-80 rounded-full bg-beige/90 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[40%] left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine/8 blur-3xl"
          />

          {/* Falling Lanyard + iOS 26 Liquid Glass Badge */}
          <motion.div
            initial={
              prefersReducedMotion
                ? {opacity: 0, y: -24, rotate: 0}
                : {opacity: 0.9, y: '-72vh', rotate: -8.5}
            }
            animate={
              prefersReducedMotion
                ? {opacity: 1, y: 0, rotate: 0}
                : {
                    opacity: 1,
                    y: 0,
                    rotate: [0, 3.8, -2.1, 0.9, 0],
                  }
            }
            exit={
              prefersReducedMotion
                ? {opacity: 0, y: -20}
                : {opacity: 0, y: '-18vh', scale: 0.96, rotate: 1.5}
            }
            transition={
              prefersReducedMotion
                ? {duration: 0.45, ease: [0.16, 1, 0.3, 1]}
                : {
                    y: {
                      type: 'spring',
                      stiffness: 112,
                      damping: 14,
                      mass: 1.15,
                    },
                    rotate: {
                      duration: 1.9,
                      times: [0, 0.32, 0.58, 0.8, 1],
                      ease: 'easeInOut',
                      delay: 0.25,
                    },
                    opacity: {duration: 0.3},
                  }
            }
            style={{transformOrigin: 'top center', perspective: 1100}}
            className="relative flex flex-col items-center"
          >
            {/* Satin Wine Lanyard Strap extending off the top viewport edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none -mt-[42vh] h-[44vh] w-8 rounded-b-sm shadow-[0_8px_24px_-10px_rgba(72,19,37,0.45)]"
              style={{
                background:
                  'linear-gradient(90deg, #4b1528 0%, #6d223b 42%, #81304c 56%, #50172b 100%)',
              }}
            >
              <div className="mx-auto h-full w-px bg-white/16" />
            </div>

            {/* Metallic Rosé-Silver Clasp Assembly */}
            <div aria-hidden="true" className="relative z-10 -mt-1 flex flex-col items-center">
              <div
                className="h-3.5 w-10 rounded-full border border-white/80 shadow-sm"
                style={{
                  background:
                    'linear-gradient(180deg, #f7f1ec 0%, #d9c3be 48%, #a68684 100%)',
                }}
              />
              <div
                className="-mt-1 h-6 w-3 rounded-b-full border border-white/75 shadow-md"
                style={{
                  background:
                    'linear-gradient(90deg, #e9dcd6 0%, #ffffff 48%, #bfa39e 100%)',
                }}
              />
              <div className="-mt-1.5 h-3 w-3 rounded-full border-2 border-[#c7a9a5] bg-[#fcfaf7] shadow-inner" />
            </div>

            {/* The iOS 26 Liquid Glass Credential Card */}
            <motion.div
              style={{rotateX, rotateY, transformStyle: 'preserve-3d'}}
              drag={!prefersReducedMotion}
              dragConstraints={{top: -12, bottom: 26, left: -24, right: 24}}
              dragElastic={0.22}
              dragSnapToOrigin
              onPointerMove={(e) => {
                if (prefersReducedMotion) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                pointerX.set(nx);
                pointerY.set(ny);
              }}
              onPointerLeave={() => {
                pointerX.set(0);
                pointerY.set(0);
              }}
              className="liquid-glass-badge relative -mt-2 w-[300px] sm:w-[330px] overflow-hidden rounded-[30px] px-5 pt-4 pb-5 cursor-grab active:cursor-grabbing"
            >
              {/* Punch Slot */}
              <div
                aria-hidden="true"
                className="mx-auto mb-4 h-2.5 w-14 rounded-full border border-wine/15 bg-ivory/85 shadow-inner"
              />

              {/* Diagonal optical light reflection */}
              <div
                aria-hidden="true"
                className="animate-specular-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/55 to-transparent"
              />

              {/* Top quiet metadata row (unboxed) */}
              <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-ink-muted">
                <span>Portfólio Profissional</span>
                <span className="tabular-nums">{PROFILE.city}</span>
              </div>

              {/* Portrait Frame */}
              <PortraitFrame
                photoUrl={photoUrl}
                variant="badge"
                className="aspect-[4/4.3] w-full shadow-[0_12px_28px_-14px_rgba(72,19,37,0.22)]"
              />

              {/* Name & Subtitle */}
              <div className="mt-4 text-center">
                <h2 className="font-display text-[26px] leading-[1.1] font-semibold tracking-tight text-ink">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-1.5 text-xs font-medium text-wine">
                  {PROFILE.roleShort}
                </p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  {PROFILE.futureGoal}
                </p>
              </div>

              {/* Subtle bottom card hairline */}
              <div className="mt-4 flex items-center justify-between border-t border-wine/10 pt-3 text-[11px] text-ink-subtle">
                <span>Apresentação</span>
                <span className="tabular-nums">2026</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Subtle Auto-Scroll Progress & Skip Control */}
          <div className="absolute right-0 bottom-8 left-0 flex flex-col items-center gap-3 px-6">
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-wine/12">
              <div
                className="h-full origin-left bg-wine/75 transition-none"
                style={{transform: `scaleX(${progress})`}}
              />
            </div>

            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => finishOnce(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-wine transition-opacity hover:opacity-75 whitespace-nowrap cursor-pointer"
              >
                <span>Ver habilidades</span>
                <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
              <span aria-hidden="true" className="text-ink-subtle/40">
                ·
              </span>
              <button
                type="button"
                onClick={() => finishOnce(false)}
                className="text-xs text-ink-muted transition-colors hover:text-ink whitespace-nowrap cursor-pointer"
              >
                Pular introdução
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
