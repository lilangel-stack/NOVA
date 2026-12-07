import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsapSetup.js';
import { useReducedMotion } from './useReducedMotion.js';

const LenisContext = createContext({
  lenisRef: { current: null },
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  isReducedMotion: false,
});

/**
 * Provides a single, StrictMode-safe Lenis smooth-scroll instance synchronized
 * with GSAP's ticker and ScrollTrigger. Automatically disables Lenis and falls
 * back to native scroll when `prefers-reduced-motion: reduce` is enabled.
 */
export function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    // Refresh ScrollTrigger once web fonts and media assets finish loading
    let isMounted = true;
    const handleWindowLoad = () => {
      if (isMounted) {
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener('load', handleWindowLoad);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) {
          ScrollTrigger.refresh();
        }
      });
    }

    // Native scroll only when reduced motion is preferred
    if (isReducedMotion) {
      lenisRef.current = null;
      return () => {
        isMounted = false;
        window.removeEventListener('load', handleWindowLoad);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleScroll);

    const updateRaf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateRaf);
    gsap.ticker.lagSmoothing(0);

    // Recalculate pins after device rotation or viewport resize settles
    let resizeTimer = null;
    const handleOrientationOrResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 180);
    };
    window.addEventListener('orientationchange', handleOrientationOrResize);

    return () => {
      isMounted = false;
      window.clearTimeout(resizeTimer);
      window.removeEventListener('load', handleWindowLoad);
      window.removeEventListener('orientationchange', handleOrientationOrResize);
      gsap.ticker.remove(updateRaf);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [isReducedMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const offset = typeof options.offset === 'number' ? options.offset : -64;

      if (lenisRef.current && !isReducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.15,
          ...options,
        });
        return;
      }

      // Native fallback (reduced motion or Lenis unavailable)
      if (typeof target === 'number') {
        window.scrollTo({ top: Math.max(0, target), behavior: 'auto' });
        return;
      }

      const element =
        typeof target === 'string' ? document.querySelector(target) : target;

      if (element) {
        const top =
          element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
      }
    },
    [isReducedMotion]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({
      lenisRef,
      scrollTo,
      stop,
      start,
      isReducedMotion,
    }),
    [scrollTo, stop, start, isReducedMotion]
  );

  return createElement(LenisContext.Provider, { value }, children);
}

export function useLenis() {
  return useContext(LenisContext);
}
