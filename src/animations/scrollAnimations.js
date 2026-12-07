/* Section-by-section GSAP & ScrollTrigger choreography for NOVA PRO.
 * Every function receives a scoped root element and is executed inside useGSAP({ scope }).
 * Only GPU-composited properties (transform, opacity, clipPath) are animated.
 */
import { gsap, MM_QUERIES, MOTION } from './gsapSetup.js';

/**
 * S1 · Hero
 * Storyboard:
 * - Mount timeline (single sequence): navbar -> title (fade + y) -> subtitle
 *   -> product (scale 0.85 -> 1 + fade) -> scroll indicator.
 * - On scroll: scroll cue fades out immediately; product drifts with subtle parallax (<= 9%).
 */
export function animateHero(heroEl, navEl) {
  if (!heroEl) return undefined;

  const q = gsap.utils.selector(heroEl);
  const mm = gsap.matchMedia();

  const buildHeroMotion = (parallaxY) => {
    const titleEl = q('.hero__title');
    const subtitleEl = q('.hero__subtitle');
    const productEl = q('.hero__product-stage');
    const scrollCueEl = q('.hero__scroll-cue');

    const entranceTargets = [navEl, ...titleEl, ...subtitleEl, ...productEl, ...scrollCueEl].filter(Boolean);

    const introTl = gsap.timeline({
      defaults: { ease: MOTION.easeEnter },
      onStart: () => {
        entranceTargets.forEach((el) => el.classList.add('is-animating-transform'));
      },
      onComplete: () => {
        entranceTargets.forEach((el) => el.classList.remove('is-animating-transform'));
      },
    });

    if (navEl) {
      introTl.from(navEl, {
        opacity: 0,
        y: -14,
        duration: 0.65,
        clearProps: 'transform,opacity',
      });
    }

    introTl
      .from(
        titleEl,
        {
          opacity: 0,
          y: 28,
          duration: MOTION.durationEnter,
          clearProps: 'transform',
        },
        navEl ? '-=0.4' : 0
      )
      .from(
        subtitleEl,
        {
          opacity: 0,
          y: 18,
          duration: 0.82,
          clearProps: 'transform',
        },
        '-=0.64'
      )
      .from(
        productEl,
        {
          opacity: 0,
          scale: 0.85,
          duration: 1.0,
          clearProps: 'scale',
        },
        '-=0.62'
      )
      .from(
        scrollCueEl,
        {
          opacity: 0,
          y: 10,
          duration: 0.55,
          clearProps: 'transform',
        },
        '-=0.45'
      );

    // Hide scroll indicator as soon as user starts scrolling
    gsap.to(scrollCueEl, {
      opacity: 0,
      y: 12,
      ease: MOTION.easeScrub,
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: '+=100',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // Subtle vertical product parallax while leaving the Hero viewport
    gsap.to(productEl, {
      yPercent: parallaxY,
      ease: MOTION.easeScrub,
      scrollTrigger: {
        trigger: heroEl,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  };

  mm.add(MM_QUERIES.desktop, () => {
    buildHeroMotion(-9);
  });

  mm.add(MM_QUERIES.tabletMobile, () => {
    buildHeroMotion(-4.5);
  });

  mm.add(MM_QUERIES.reducedMotion, () => {
    gsap.set([navEl, ...q('.hero__title, .hero__subtitle, .hero__product-stage, .hero__scroll-cue')].filter(Boolean), {
      opacity: 1,
      clearProps: 'transform',
    });
  });

  return mm;
}

/**
 * S2 · Product Reveal (pinned, ~250vh desktop / ~185vh mobile)
 * Storyboard (normalized progress 0 -> 1):
 * - 0.00 -> 0.35: product scales 0.42 -> 1.0, rotates -12deg -> 7deg; cold graphite atmosphere rises.
 * - 0.20 -> 0.50: side engineering callouts enter with short horizontal slide.
 * - 0.50 -> 0.80: product scales 1.0 -> 1.24, settles to 0deg; side callouts fade out.
 * - 0.70 -> 1.00: product dims softly for contrast; central headline emerges.
 */
export function animateProductReveal(sectionEl, motionState = null) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const buildReveal = (isDesktop) => {
    const toneEl = q('.reveal__tone-bg');
    const productEl = q('.reveal__product');
    const leftCalloutEl = q('.reveal__callout--left');
    const rightCalloutEl = q('.reveal__callout--right');
    const headlineEl = q('.reveal__headline');

    gsap.set(toneEl, { opacity: 0 });
    gsap.set(productEl, { opacity: 1, clearProps: 'transform' });

    if (motionState) {
      motionState.scale = isDesktop ? 0.56 : 0.72;
      motionState.rotY = isDesktop ? -1.05 : -0.48;
      motionState.rotX = isDesktop ? 0.22 : 0.08;
      motionState.rotZ = isDesktop ? -0.14 : 0;
      motionState.explode = 0;
    } else {
      gsap.set(productEl, {
        scale: isDesktop ? 0.42 : 0.66,
        rotation: isDesktop ? -12 : 0,
        transformOrigin: '50% 50%',
      });
    }

    gsap.set(leftCalloutEl, {
      opacity: 0,
      x: isDesktop ? -28 : 0,
      y: isDesktop ? 0 : 18,
    });
    gsap.set(rightCalloutEl, {
      opacity: 0,
      x: isDesktop ? 28 : 0,
      y: isDesktop ? 0 : 18,
    });
    gsap.set(headlineEl, { opacity: 0, y: 26, scale: 0.97 });

    const tl = gsap.timeline({
      defaults: { ease: MOTION.easeScrub },
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 1.5 : 0.85))}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // 0.00 -> 0.35: initial 3D zoom-in, orbital reveal & background tone shift
    if (motionState) {
      tl.to(
        motionState,
        {
          scale: isDesktop ? 1.0 : 1.02,
          rotY: isDesktop ? 0.46 : 0.24,
          rotX: 0.06,
          rotZ: isDesktop ? 0.08 : 0,
          duration: 0.35,
        },
        0
      );
    } else {
      tl.to(
        productEl,
        {
          scale: isDesktop ? 1 : 1.02,
          rotation: isDesktop ? 7 : 0,
          duration: 0.35,
        },
        0
      );
    }

    tl.to(
      toneEl,
      {
        opacity: 1,
        duration: 0.35,
      },
      0
    );

    // 0.20 -> 0.50: lateral callouts appear
    tl.to(
      leftCalloutEl,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.3,
      },
      0.2
    ).to(
      rightCalloutEl,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.3,
      },
      0.22
    );

    // 0.50 -> 0.80: product macro close-up orbit & callouts exit
    if (motionState) {
      tl.to(
        motionState,
        {
          scale: isDesktop ? 1.18 : 1.1,
          rotY: isDesktop ? -0.24 : -0.14,
          rotX: 0.02,
          rotZ: 0,
          duration: 0.3,
        },
        0.5
      );
    } else {
      tl.to(
        productEl,
        {
          scale: isDesktop ? 1.24 : 1.12,
          rotation: 0,
          duration: 0.3,
        },
        0.5
      );
    }

    tl.to(
      leftCalloutEl,
      {
        opacity: 0,
        x: isDesktop ? -18 : 0,
        y: isDesktop ? 0 : -12,
        duration: 0.24,
      },
      0.52
    ).to(
      rightCalloutEl,
      {
        opacity: 0,
        x: isDesktop ? 18 : 0,
        y: isDesktop ? 0 : -12,
        duration: 0.24,
      },
      0.52
    );

    // 0.70 -> 1.00: dim product softly and reveal central statement
    tl.to(
      productEl,
      {
        opacity: 0.28,
        duration: 0.28,
      },
      0.7
    ).to(
      headlineEl,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.3,
      },
      0.7
    );
  };

  mm.add(MM_QUERIES.desktop, () => buildReveal(true));
  mm.add(MM_QUERIES.tabletMobile, () => buildReveal(false));

  mm.add(MM_QUERIES.reducedMotion, () => {
    if (motionState) {
      motionState.scale = 1;
      motionState.rotY = -0.45;
      motionState.rotX = 0.08;
      motionState.rotZ = 0;
      motionState.explode = 0;
    }
    gsap.set(q('.reveal__tone-bg, .reveal__product, .reveal__callout, .reveal__headline'), {
      opacity: 1,
      clearProps: 'transform',
    });
  });

  return mm;
}

/**
 * S3 · Technology
 * Storyboard:
 * - Block A (pinned):
 *   0.00 -> 0.08: intro header fades gently; headphones open into initial disassembly angle.
 *   0.08 -> 0.78: camera glides close to each of the 5 separated components sequentially
 *                 (0 -> 4) while a live 3D-projected leader line connects each description
 *                 directly to the physical part on screen.
 *   0.78 -> 0.86: callout fades out, camera pulls back to full product frame, pieces reassemble.
 *   0.85 -> 1.00: reassembled headphones complete a crisp 360-degree studio spin before
 *                 releasing the pin into Block B (Audio espacial 360°).
 * - Blocks B & C: viewport stagger reveal (once: true) + subtle vertical parallax.
 */
export function animateTechnology(sectionEl, explodeMotionState = null) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const buildTechMotion = (isDesktop) => {
    // -------------------------------------------------------------------------
    // Block A: Pinned full-stage 3D close-up disassembly + connected callout + 360° spin
    // -------------------------------------------------------------------------
    const disassemblyBlock = q('.tech-block--disassembly')[0];
    if (disassemblyBlock) {
      const introEl = disassemblyBlock.querySelector('.disassembly__intro');
      const pieces = disassemblyBlock.querySelectorAll('.disassembly__piece');

      pieces.forEach((piece, index) => {
        gsap.set(piece, {
          opacity: index === 0 ? 1 : 0,
          y: index === 0 ? 0 : 14,
        });
      });

      if (introEl) {
        gsap.set(introEl, { opacity: 1, y: 0 });
      }

      if (explodeMotionState) {
        // Start small & tucked cleanly below the intro header so there is zero text overlap
        explodeMotionState.explode = 0;
        explodeMotionState.rotY = -0.35;
        explodeMotionState.rotX = 0.08;
        explodeMotionState.scale = isDesktop ? 0.48 : 0.5;
        explodeMotionState.posY = isDesktop ? -0.42 : -0.32;
        explodeMotionState.activePiece = -1;
        explodeMotionState.focusZoom = 0;
        explodeMotionState.calloutOpacity = 0;
      }

      const disassemblyTl = gsap.timeline({
        defaults: { ease: MOTION.easeScrub },
        scrollTrigger: {
          trigger: disassemblyBlock,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 4.4 : 3.1))}`,
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!explodeMotionState) return;
            const p = self.progress;

            if (p < 0.07 || p >= 0.8) {
              explodeMotionState.activePiece = -1;
            } else if (p < 0.22) {
              explodeMotionState.activePiece = 0;
            } else if (p < 0.37) {
              explodeMotionState.activePiece = 1;
            } else if (p < 0.52) {
              explodeMotionState.activePiece = 2;
            } else if (p < 0.66) {
              explodeMotionState.activePiece = 3;
            } else {
              explodeMotionState.activePiece = 4;
            }
          },
        },
      });

      // 0.00 -> 0.08: fade intro softly out as 3D model rotates into engineering angle & begins opening
      if (introEl) {
        disassemblyTl.to(introEl, { opacity: 0, y: -18, duration: 0.06 }, 0.03);
      }

      if (explodeMotionState) {
        // Phase 1 (0.00 -> 0.78): grow from small -> full size while disassembling & framing each piece
        disassemblyTl
          .to(
            explodeMotionState,
            {
              scale: isDesktop ? 0.96 : 0.9,
              posY: -0.05,
              explode: 0.28,
              rotY: -0.76,
              rotX: 0.14,
              focusZoom: 1,
              duration: 0.09,
            },
            0
          )
          .to(
            explodeMotionState,
            {
              calloutOpacity: 1,
              duration: 0.04,
            },
            0.075
          )
          .to(
            explodeMotionState,
            {
              explode: 1,
              rotY: -0.82,
              rotX: 0.15,
              duration: 0.69,
            },
            0.09
          )
          // Phase 2 (0.78 -> 0.86): hide callout, pull camera back & smoothly reassemble all 5 pieces
          .to(
            explodeMotionState,
            {
              calloutOpacity: 0,
              focusZoom: 0,
              duration: 0.04,
            },
            0.78
          )
          .to(
            explodeMotionState,
            {
              explode: 0,
              scale: isDesktop ? 1.0 : 0.94,
              rotX: 0.08,
              duration: 0.08,
            },
            0.8
          )
          // Phase 3 (0.85 -> 1.00): full 360-degree studio spin of the reassembled NOVA PRO
          .to(
            explodeMotionState,
            {
              rotY: -0.82 + Math.PI * 2,
              duration: 0.15,
              ease: 'power1.inOut',
            },
            0.85
          );
      }

      // Synchronized piece description cross-fades inside the floating connected callout
      const transitions = [
        { outIdx: 0, inIdx: 1, at: 0.2 },
        { outIdx: 1, inIdx: 2, at: 0.35 },
        { outIdx: 2, inIdx: 3, at: 0.5 },
        { outIdx: 3, inIdx: 4, at: 0.64 },
      ];

      transitions.forEach(({ outIdx, inIdx, at }) => {
        if (pieces[outIdx]) {
          disassemblyTl.to(
            pieces[outIdx],
            { opacity: 0, y: -12, duration: 0.03 },
            at
          );
        }
        if (pieces[inIdx]) {
          disassemblyTl.to(
            pieces[inIdx],
            { opacity: 1, y: 0, duration: 0.04 },
            at + 0.02
          );
        }
      });
    }

    // -------------------------------------------------------------------------
    // Blocks B & C: Viewport entrance stagger + subtle parallax
    // -------------------------------------------------------------------------
    const standardBlocks = q('.tech-block--fullbleed, .tech-block--stat');

    standardBlocks.forEach((block) => {
      const items = block.querySelectorAll('.tech-reveal');
      if (items.length) {
        gsap.from(items, {
          opacity: 0,
          y: 28,
          duration: MOTION.durationEnter,
          stagger: 0.12,
          ease: MOTION.easeEnter,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: block,
            start: 'top 78%',
            once: true,
          },
        });
      }

      const parallaxTarget = block.querySelector('.tech-parallax');
      if (parallaxTarget) {
        const shift = isDesktop ? 6 : 2.5;
        gsap.fromTo(
          parallaxTarget,
          { yPercent: -shift },
          {
            yPercent: shift,
            ease: MOTION.easeScrub,
            scrollTrigger: {
              trigger: block,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    // Subtle scale breathing on full-bleed spatial backdrop
    const spatialVisual = q('.tech-spatial__backdrop');
    if (spatialVisual.length) {
      gsap.fromTo(
        spatialVisual,
        { scale: isDesktop ? 1.08 : 1.04 },
        {
          scale: 1,
          ease: MOTION.easeScrub,
          scrollTrigger: {
            trigger: q('.tech-block--fullbleed'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }
  };

  mm.add(MM_QUERIES.desktop, () => buildTechMotion(true));
  mm.add(MM_QUERIES.tabletMobile, () => buildTechMotion(false));

  mm.add(MM_QUERIES.reducedMotion, () => {
    if (explodeMotionState) {
      explodeMotionState.explode = 1;
      explodeMotionState.rotY = -0.78;
      explodeMotionState.rotX = 0.16;
      explodeMotionState.activePiece = -1;
      explodeMotionState.focusZoom = 0;
      explodeMotionState.calloutOpacity = 0;
    }
    gsap.set(
      q('.disassembly__intro, .disassembly__piece, .tech-reveal, .tech-parallax, .tech-spatial__backdrop'),
      {
        opacity: 1,
        clearProps: 'transform',
      }
    );
  });

  return mm;
}

/**
 * S4 · Visual Immersion (pinned)
 * Storyboard (progress 0 -> 1):
 * - 0.00 -> 0.65: centered inset scene expands to fullscreen via clip-path; inner visual zooms out gently.
 * - 0.42 -> 0.78: protective dark gradient deepens; headline emerges over the nocturnal scene.
 * - 0.80 -> 1.00: perimeter darkens into #050505 to bridge smoothly into S5 Design.
 */
export function animateImmersion(sectionEl) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const buildImmersion = (isDesktop) => {
    const frameEl = q('.immersion__frame');
    const visualEl = q('.immersion__visual');
    const scrimEl = q('.immersion__scrim');
    const copyEl = q('.immersion__copy');
    const exitVeilEl = q('.immersion__exit-veil');

    const startClip = isDesktop
      ? 'inset(14% 12% 14% 12% round 24px)'
      : 'inset(8% 6% 8% 6% round 16px)';

    gsap.set(frameEl, { clipPath: startClip });
    gsap.set(visualEl, { scale: isDesktop ? 1.16 : 1.08 });
    gsap.set(scrimEl, { opacity: 0.42 });
    gsap.set(copyEl, { opacity: 0, y: 26 });
    gsap.set(exitVeilEl, { opacity: 0 });

    const tl = gsap.timeline({
      defaults: { ease: MOTION.easeScrub },
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 1.3 : 0.75))}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // 0.00 -> 0.65: clip-path expansion + controlled zoom
    tl.to(
      frameEl,
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        duration: 0.65,
      },
      0
    ).to(
      visualEl,
      {
        scale: 1,
        duration: 0.65,
      },
      0
    );

    // 0.42 -> 0.78: headline reveal with guaranteed contrast scrim
    tl.to(
      scrimEl,
      {
        opacity: 0.86,
        duration: 0.36,
      },
      0.42
    ).to(
      copyEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
      },
      0.44
    );

    // 0.80 -> 1.00: smooth tonal bridge into S5 (#050505)
    tl.to(
      exitVeilEl,
      {
        opacity: 0.72,
        duration: 0.2,
      },
      0.8
    );
  };

  mm.add(MM_QUERIES.desktop, () => buildImmersion(true));
  mm.add(MM_QUERIES.tabletMobile, () => buildImmersion(false));

  mm.add(MM_QUERIES.reducedMotion, () => {
    gsap.set(q('.immersion__frame'), { clipPath: 'none' });
    gsap.set(q('.immersion__visual, .immersion__copy'), {
      opacity: 1,
      clearProps: 'transform',
    });
    gsap.set(q('.immersion__scrim'), { opacity: 0.82 });
    gsap.set(q('.immersion__exit-veil'), { opacity: 0 });
  });

  return mm;
}

/**
 * S5 · Design and Materials
 * Storyboard:
 * - Asymmetric editorial composition with four craftsmanship narratives.
 * - Viewport reveal per story + subtle differential parallax between layers on desktop.
 */
export function animateDesign(sectionEl) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const buildDesignMotion = (isDesktop) => {
    const header = q('.design__header');
    if (header.length) {
      gsap.from(header, {
        opacity: 0,
        y: 24,
        duration: MOTION.durationEnter,
        ease: MOTION.easeEnter,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: header[0],
          start: 'top 82%',
          once: true,
        },
      });
    }

    const items = q('.design-item');
    items.forEach((item) => {
      const revealEls = item.querySelectorAll('.design-reveal');
      if (revealEls.length) {
        gsap.from(revealEls, {
          opacity: 0,
          y: 26,
          duration: MOTION.durationEnter,
          stagger: 0.1,
          ease: MOTION.easeEnter,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            once: true,
          },
        });
      }

      if (isDesktop) {
        const mediaEl = item.querySelector('.design-item__media-inner');
        const speed = item.dataset.parallaxSpeed === 'medium' ? 8 : 4;
        if (mediaEl) {
          gsap.fromTo(
            mediaEl,
            { yPercent: -speed },
            {
              yPercent: speed,
              ease: MOTION.easeScrub,
              scrollTrigger: {
                trigger: item,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }
    });
  };

  mm.add(MM_QUERIES.desktop, () => buildDesignMotion(true));
  mm.add(MM_QUERIES.tabletMobile, () => buildDesignMotion(false));

  mm.add(MM_QUERIES.reducedMotion, () => {
    gsap.set(q('.design__header, .design-reveal, .design-item__media-inner'), {
      opacity: 1,
      clearProps: 'transform',
    });
  });

  return mm;
}

/**
 * S6 · Specifications
 * Storyboard:
 * - Clean hairline-separated grid with cascading row entrance.
 */
export function animateSpecifications(sectionEl) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const runCascade = () => {
    const header = q('.specs__header');
    const items = q('.spec-item');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top 78%',
        once: true,
      },
    });

    if (header.length) {
      tl.from(header, {
        opacity: 0,
        y: 20,
        duration: 0.75,
        ease: MOTION.easeEnter,
        clearProps: 'transform',
      });
    }

    if (items.length) {
      tl.from(
        items,
        {
          opacity: 0,
          y: 16,
          duration: 0.65,
          stagger: MOTION.staggerTight,
          ease: MOTION.easeEnter,
          clearProps: 'transform',
        },
        '-=0.45'
      );
    }
  };

  mm.add(MM_QUERIES.desktop, runCascade);
  mm.add(MM_QUERIES.tabletMobile, runCascade);

  mm.add(MM_QUERIES.reducedMotion, () => {
    gsap.set(q('.specs__header, .spec-item'), {
      opacity: 1,
      clearProps: 'transform',
    });
  });

  return mm;
}

/**
 * S7 · Final CTA
 * Storyboard:
 * - Rim-lit product enters first, followed sequentially by title -> price -> CTA button.
 */
export function animateFinalCTA(sectionEl) {
  if (!sectionEl) return undefined;

  const q = gsap.utils.selector(sectionEl);
  const mm = gsap.matchMedia();

  const runFinalEntrance = () => {
    const productEl = q('.final-cta__product');
    const titleEl = q('.final-cta__title');
    const priceEl = q('.final-cta__price-block');
    const actionEl = q('.final-cta__action');

    const tl = gsap.timeline({
      defaults: { ease: MOTION.easeEnter },
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top 74%',
        once: true,
      },
    });

    tl.from(productEl, {
      opacity: 0,
      scale: 0.94,
      duration: 0.95,
      clearProps: 'transform',
    })
      .from(
        titleEl,
        {
          opacity: 0,
          y: 24,
          duration: MOTION.durationEnter,
          clearProps: 'transform',
        },
        '-=0.58'
      )
      .from(
        priceEl,
        {
          opacity: 0,
          y: 16,
          duration: 0.75,
          clearProps: 'transform',
        },
        '-=0.62'
      )
      .from(
        actionEl,
        {
          opacity: 0,
          y: 14,
          duration: 0.72,
          clearProps: 'transform',
        },
        '-=0.58'
      );
  };

  mm.add(MM_QUERIES.desktop, runFinalEntrance);
  mm.add(MM_QUERIES.tabletMobile, runFinalEntrance);

  mm.add(MM_QUERIES.reducedMotion, () => {
    gsap.set(
      q('.final-cta__product, .final-cta__title, .final-cta__price-block, .final-cta__action'),
      {
        opacity: 1,
        clearProps: 'transform',
      }
    );
  });

  return mm;
}
