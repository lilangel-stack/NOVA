import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { HERO_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateHero } from '../animations/scrollAnimations.js';
import { useLenis } from '../hooks/useLenis.js';

/**
 * S1 · Hero (100svh)
 * Presents the 3D product silhouette with breathing radial ambient lighting,
 * a unified mount entrance timeline (navbar -> title -> subtitle -> product -> cue),
 * and subtle scroll-driven product parallax.
 */
export default function Hero({ navRef, productId = 'nova-pro', content = HERO_CONTENT }) {
  const sectionRef = useRef(null);
  const { scrollTo } = useLenis();

  useGSAP(
    () => {
      animateHero(sectionRef.current, navRef?.current ?? null);
    },
    { scope: sectionRef, dependencies: [productId] }
  );

  const handleScrollCueClick = () => {
    scrollTo('#producto', { offset: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="hero-heading"
      className="hero surface-noise"
    >
      <div className="hero__ambient animate-ambient-breathe" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__header">
          <h1 id="hero-heading" className="hero__title">
            {content.title}
          </h1>
          <p className="hero__subtitle">{content.subtitle}</p>
        </div>

        <div className="hero__product-stage">
          <HeadphonesStage
            productId={productId}
            mode="hero"
            className="hero__product-svg"
            ariaLabel={content.productAlt}
          />
        </div>

        <button
          type="button"
          className="hero__scroll-cue"
          aria-label={content.scrollCueLabel}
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
