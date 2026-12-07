import { useRef } from 'react';
import HeadphonesRender from '../components/HeadphonesRender.jsx';
import { IMMERSION_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateImmersion } from '../animations/scrollAnimations.js';

/**
 * S4 · Visual Immersion (pinned)
 * Expands a centered nocturnal frame to fullscreen using clip-path + scale,
 * unveils the statement over a contrast-safe gradient overlay, and transitions
 * smoothly into S5 Design.
 */
export default function Immersion({
  productId = 'nova-pro',
  content = IMMERSION_CONTENT,
}) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateImmersion(sectionRef.current);
    },
    { scope: sectionRef, dependencies: [productId] }
  );

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="immersion-heading"
      className="immersion"
    >
      <div className="immersion__frame is-animating-clip">
        <div
          className="immersion__visual"
          role="img"
          aria-label={content.sceneAlt}
        >
          <div className="immersion__bokeh-layer" aria-hidden="true" />
          <div className="immersion__horizon-glow" aria-hidden="true" />
          <div className="immersion__silhouette" aria-hidden="true">
            <HeadphonesRender
              productId={productId}
              shot="immersion"
              decorative
              className="immersion__svg"
            />
          </div>
        </div>

        <div className="immersion__scrim" aria-hidden="true" />

        <div className="container immersion__copy">
          <h2 id="immersion-heading" className="immersion__headline">
            {content.headline}
          </h2>
        </div>

        <div className="immersion__exit-veil" aria-hidden="true" />
      </div>
    </section>
  );
}
