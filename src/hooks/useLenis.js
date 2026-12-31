import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export function useLenis() {
  const lenisRef = useRef(null);

  useEffect(() => {
    // smoothWheel works on all desktops (including touchscreen laptops)
    // while syncTouch: false keeps native 60fps momentum scrolling on mobile
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = (target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.0 });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return { scrollTo };
}
