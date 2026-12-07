import { useRef } from 'react';
import HeadphonesRender from '../components/HeadphonesRender.jsx';
import { IMMERSION_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateImmersion } from '../animations/scrollAnimations.js';

/**
 * S4 · Visual Immersion (pinned)
 * Expands a centered nocturnal frame to fullscreen using clip-path + scale,
 * unveils the statement over a contrast-safe gradient overlay, and transitions
 * smoothly into the dark obsidian canvas of S5 Design.
 */
export default function Immersion() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateImmersion(sectionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={IMMERSION_CONTENT.id}
      aria-labelledby="immersion-heading"
      className="immersion"
    >
      <div className="immersion__frame is-animating-clip">
        {/* Atmospheric nocturnal city-bokeh & rim-lit acoustic visual (pure CSS + SVG) */}
        <div
          className="immersion__visual"
          role="img"
          aria-label={IMMERSION_CONTENT.sceneAlt}
        >
          <div className="immersion__bokeh-layer" aria-hidden="true" />
          <div className="immersion__horizon-glow" aria-hidden="true" />
          <div className="immersion__silhouette" aria-hidden="true">
            <HeadphonesRender shot="immersion" decorative className="immersion__svg" />
          </div>
        </div>

        {/* Contrast scrim guaranteeing >= 4.5:1 text legibility */}
        <div className="immersion__scrim" aria-hidden="true" />

        {/* Centered editorial overlay statement */}
        <div className="container immersion__copy">
          <h2 id="immersion-heading" className="immersion__headline">
            {IMMERSION_CONTENT.headline}
          </h2>
        </div>

        {/* Tonal exit veil transitioning seamlessly into #050505 */}
        <div className="immersion__exit-veil" aria-hidden="true" />
      </div>
    </section>
  );
}
