import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { HERO_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateHero } from '../animations/scrollAnimations.js';
import { useLenis } from '../hooks/useLenis.js';

/**
 * S1 · Hero (100svh)
 * Presents the main product silhouette with breathing radial ambient lighting,
 * a unified mount entrance timeline (navbar -> title -> subtitle -> product -> cue),
 * and subtle scroll-driven product parallax.
 */
export default function Hero({ navRef }) {
  const sectionRef = useRef(null);
  const { scrollTo } = useLenis();

  useGSAP(
    () => {
      animateHero(sectionRef.current, navRef?.current ?? null);
    },
    { scope: sectionRef }
  );

  const handleScrollCueClick = () => {
    scrollTo('#producto', { offset: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id={HERO_CONTENT.id}
      aria-labelledby="hero-heading"
      className="hero surface-noise"
    >
      {/* Subtle breathing radial ambient light behind the product */}
      <div className="hero__ambient animate-ambient-breathe" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__header">
          <h1 id="hero-heading" className="hero__title">
            {HERO_CONTENT.title}
          </h1>
          <p className="hero__subtitle">{HERO_CONTENT.subtitle}</p>
        </div>

        <div className="hero__product-stage">
          <HeadphonesStage
            mode="hero"
            className="hero__product-svg"
            ariaLabel={HERO_CONTENT.productAlt}
          />
        </div>

        <button
          type="button"
          className="hero__scroll-cue"
          aria-label={HERO_CONTENT.scrollCueLabel}
          onClick={handleScrollCueClick}
        >
          <span className="hero__scroll-line" aria-hidden="true" />
          <ChevronDown
            size={18}
            strokeWidth={1.6}
            className="hero__scroll-chevron animate-scroll-cue"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
}
