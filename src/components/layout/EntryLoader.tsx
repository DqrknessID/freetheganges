import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface EntryLoaderProps {
  forceVisible?: boolean;
}

const isTestRuntime = () =>
  typeof window === 'undefined' ||
  process.env.NODE_ENV === 'test' ||
  window.navigator?.userAgent?.includes('jsdom');

export const EntryLoader: React.FC<EntryLoaderProps> = ({ forceVisible = false }) => {
  const [visible, setVisible] = useState<boolean>(() => forceVisible || !isTestRuntime());
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || typeof window === 'undefined') {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = previousOverflow;
          setVisible(false);
        },
      });

      if (prefersReducedMotion) {
        tl.to(overlayRef.current, {
          opacity: 0,
          duration: 0.35,
          delay: 0.25,
          ease: 'power2.out',
        });
        return;
      }

      // Initial entrance pop + smooth 360-degree logo spin
      tl.fromTo(
        logoRef.current,
        { scale: 0.78, rotation: -35, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.35,
          ease: 'back.out(1.4)',
        },
        0
      )
        .to(
          logoRef.current,
          {
            rotation: 360,
            duration: 1.05,
            ease: 'power2.inOut',
          },
          0.18
        )
        .fromTo(
          ringRef.current,
          { rotation: 0, scale: 0.88, opacity: 0 },
          {
            rotation: -360,
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power2.inOut',
          },
          0
        )
        .fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power2.inOut',
          },
          0.08
        )
        // Smooth lift & fade out
        .to(
          contentRef.current,
          {
            opacity: 0,
            scale: 1.05,
            duration: 0.28,
            ease: 'power2.in',
          },
          1.12
        )
        .to(
          overlayRef.current,
          {
            opacity: 0,
            yPercent: -6,
            duration: 0.35,
            ease: 'power3.inOut',
          },
          1.22
        );
    }, overlayRef);

    return () => {
      document.body.style.overflow = previousOverflow;
      ctx.revert();
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-busy="true"
      aria-label="Loading Free the Ganges"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base text-text-primary select-none pointer-events-auto"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-5 px-6 text-center">
        {/* Centered Spinning Logo + Orbital Accent Ring */}
        <div className="relative flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36">
          <div
            ref={ringRef}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-ink/20 border-t-brand-emerald border-r-brand-cobalt will-change-transform"
          />
          <img
            ref={logoRef}
            src="/logo.png"
            alt="Free the Ganges loading emblem"
            width={112}
            height={112}
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain will-change-transform"
          />
        </div>

        {/* Wordmark & Ink-Bordered Progress Track */}
        <div className="flex flex-col items-center gap-2.5">
          <span className="font-display font-extrabold tracking-tight text-lg sm:text-xl text-text-primary">
            FREE THE GANGES
          </span>
          <div className="w-36 h-1.5 rounded-full bg-surface-elevated border border-ink overflow-hidden">
            <div
              ref={progressRef}
              className="h-full w-full bg-brand-emerald origin-left will-change-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
