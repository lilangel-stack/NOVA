import { useRef } from 'react';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { PRODUCT_REVEAL_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateProductReveal } from '../animations/scrollAnimations.js';

/**
 * S2 · Product Reveal (pinned, ~250vh scroll travel on desktop)
 * 100% scroll-driven 3D showcase: zooms and orbits the Three.js model while shifting
 * atmospheric tone, reveals lateral callouts, then unveils the central headline.
 */
export default function ProductReveal() {
  const sectionRef = useRef(null);
  const motionStateRef = useRef({
    scale: 0.56,
    rotX: 0.22,
    rotY: -1.05,
    rotZ: -0.14,
    explode: 0,
  });

  useGSAP(
    () => {
      animateProductReveal(sectionRef.current, motionStateRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={PRODUCT_REVEAL_CONTENT.id}
      aria-labelledby="reveal-heading"
      className="reveal"
    >
      {/* GPU-composited atmospheric tone transition layer (#050505 -> cool graphite) */}
      <div className="reveal__tone-bg" aria-hidden="true" />
      <div className="reveal__radial-light" aria-hidden="true" />

      <div className="container reveal__stage">
        {/* Lateral technical callout — Left (progress 0.20 -> 0.50) */}
        <aside className="reveal__callout reveal__callout--left">
          <span className="reveal__callout-line" aria-hidden="true" />
          <p className="reveal__callout-title">
            {PRODUCT_REVEAL_CONTENT.leftCallout.title}
          </p>
          <p className="reveal__callout-detail">
            {PRODUCT_REVEAL_CONTENT.leftCallout.detail}
          </p>
        </aside>

        {/* Central 3D product focal plane */}
        <div className="reveal__product">
          <HeadphonesStage
            mode="reveal"
            motionStateRef={motionStateRef}
            interactive={false}
            className="reveal__product-svg"
            ariaLabel={PRODUCT_REVEAL_CONTENT.productAlt}
          />
        </div>

        {/* Lateral technical callout — Right (progress 0.22 -> 0.50) */}
        <aside className="reveal__callout reveal__callout--right">
          <span className="reveal__callout-line" aria-hidden="true" />
          <p className="reveal__callout-title">
            {PRODUCT_REVEAL_CONTENT.rightCallout.title}
          </p>
          <p className="reveal__callout-detail">
            {PRODUCT_REVEAL_CONTENT.rightCallout.detail}
          </p>
        </aside>

        {/* Central narrative headline (progress 0.70 -> 1.00) */}
        <div className="reveal__headline-wrap">
          <h2 id="reveal-heading" className="reveal__headline">
            {PRODUCT_REVEAL_CONTENT.headline}
          </h2>
        </div>
      </div>
    </section>
  );
}
