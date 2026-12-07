/* Centralized GSAP + ScrollTrigger registration and shared motion constants */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export const MOTION = {
  durationEnter: 0.9,
  durationFast: 0.45,
  easeEnter: 'power3.out',
  easeSmooth: 'power2.out',
  easeScrub: 'none',
  staggerBase: 0.1,
  staggerTight: 0.07,
};

export const MM_QUERIES = {
  desktop: '(min-width: 1025px) and (prefers-reduced-motion: no-preference)',
  tabletMobile: '(max-width: 1024px) and (prefers-reduced-motion: no-preference)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

export { gsap, ScrollTrigger, useGSAP };
