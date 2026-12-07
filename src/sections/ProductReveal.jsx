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
export default function ProductReveal({
  productId = 'nova-pro',
  content = PRODUCT_REVEAL_CONTENT,
}) {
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
    { scope: sectionRef, dependencies: [productId] }
  );

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="reveal-heading"
      className="reveal"
    >
      <div className="reveal__tone-bg" aria-hidden="true" />
      <div className="reveal__radial-light" aria-hidden="true" />

      <div className="container reveal__stage">
        <aside className="reveal__callout reveal__callout--left">
          <span className="reveal__callout-line" aria-hidden="true" />
          <p className="reveal__callout-title">{content.leftCallout.title}</p>
          <p className="reveal__callout-detail">{content.leftCallout.detail}</p>
        </aside>

        <div className="reveal__product">
          <HeadphonesStage
            productId={productId}
            mode="reveal"
            motionStateRef={motionStateRef}
            interactive={false}
            className="reveal__product-svg"
            ariaLabel={content.productAlt}
          />
        </div>

        <aside className="reveal__callout reveal__callout--right">
          <span className="reveal__callout-line" aria-hidden="true" />
          <p className="reveal__callout-title">{content.rightCallout.title}</p>
          <p className="reveal__callout-detail">{content.rightCallout.detail}</p>
        </aside>

        <div className="reveal__headline-wrap">
          <h2 id="reveal-heading" className="reveal__headline">
            {content.headline}
          </h2>
        </div>
      </div>
    </section>
  );
}
