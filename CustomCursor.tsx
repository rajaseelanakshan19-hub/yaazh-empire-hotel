import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], select, summary, label, [data-cursor="interactive"], [tabindex]:not([tabindex="-1"])';

export function CustomCursor() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const dotWrapperRef = useRef<HTMLDivElement | null>(null);
  const ringWrapperRef = useRef<HTMLDivElement | null>(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateCapabilities = () => {
      const finePointer = pointerQuery.matches;
      setIsDesktop(finePointer);
      setReducedMotion(motionQuery.matches);
      if (!finePointer) {
        visibleRef.current = false;
        setIsVisible(false);
      }
    };

    updateCapabilities();
    pointerQuery.addEventListener('change', updateCapabilities);
    motionQuery.addEventListener('change', updateCapabilities);

    return () => {
      pointerQuery.removeEventListener('change', updateCapabilities);
      motionQuery.removeEventListener('change', updateCapabilities);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDesktop && isVisible) {
      root.classList.add('has-custom-cursor');
    } else {
      root.classList.remove('has-custom-cursor');
    }
    return () => {
      root.classList.remove('has-custom-cursor');
    };
  }, [isDesktop, isVisible]);

  useEffect(() => {
    if (!isDesktop) return;

    let rafId = 0;

    const updateDotTransform = (x: number, y: number) => {
      if (dotWrapperRef.current) {
        dotWrapperRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const updateRingTransform = (x: number, y: number) => {
      if (ringWrapperRef.current) {
        ringWrapperRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const animateRing = () => {
      if (reducedMotion) {
        ringPos.current = { ...targetPos.current };
        updateRingTransform(ringPos.current.x, ringPos.current.y);
        rafId = 0;
        return;
      }

      const dx = targetPos.current.x - ringPos.current.x;
      const dy = targetPos.current.y - ringPos.current.y;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        ringPos.current.x += dx * 0.16;
        ringPos.current.y += dy * 0.16;
        updateRingTransform(ringPos.current.x, ringPos.current.y);
        rafId = window.requestAnimationFrame(animateRing);
      } else {
        ringPos.current = { ...targetPos.current };
        updateRingTransform(ringPos.current.x, ringPos.current.y);
        rafId = 0;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        visibleRef.current = false;
        setIsVisible(false);
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      targetPos.current = { x, y };

      if (!visibleRef.current) {
        ringPos.current = { x, y };
        visibleRef.current = true;
        setIsVisible(true);
      }

      updateDotTransform(x, y);
      if (reducedMotion) {
        ringPos.current = { x, y };
        updateRingTransform(x, y);
      }

      const target = e.target as Element | null;
      const interactiveMatch = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
      setIsInteractive(interactiveMatch);

      if (!rafId && !reducedMotion) {
        rafId = window.requestAnimationFrame(animateRing);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        visibleRef.current = false;
        setIsVisible(false);
        return;
      }
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIsInteractive(false);
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animateRing);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDesktop, reducedMotion]);

  if (!isDesktop) {
    return null;
  }

  return (
    <>
      {/* Trailing Warm Gold Ring */}
      <div
        ref={ringWrapperRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        <span
          className={`block -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border transition-[transform,border-color,background-color] duration-200 ease-out motion-reduce:transition-none ${
            isPressed ? 'scale-90' : isInteractive ? 'scale-[1.42]' : 'scale-100'
          } ${
            isInteractive
              ? 'border-[#C89D54] dark:border-[#E2C382] bg-[#C89D54]/12 dark:bg-[#E2C382]/14'
              : 'border-[#9D7635]/75 dark:border-[#E2C382]/75 bg-transparent'
          }`}
        />
      </div>

      {/* Crisp Center Warm Gold Accent Dot */}
      <div
        ref={dotWrapperRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ willChange: 'transform' }}
      >
        <span
          className={`block -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#C89D54] dark:bg-[#E2C382] shadow-[0_0_8px_rgba(200,157,84,0.6)] transition-transform duration-150 ease-out motion-reduce:transition-none ${
            isPressed ? 'scale-75' : isInteractive ? 'scale-110' : 'scale-100'
          }`}
        />
      </div>
    </>
  );
}
