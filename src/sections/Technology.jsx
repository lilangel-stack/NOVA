import { useMemo, useRef } from 'react';
import HeadphonesSvg from '../components/HeadphonesSvg.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { TECHNOLOGY_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateTechnology } from '../animations/scrollAnimations.js';

/**
 * S3 · Technology
 * Three deliberately contrasting editorial compositions:
 * A) Full-stage pinned 3D disassembly: zooms close into each of the 5 internal
 *    components with a live 3D-connected leader line and description, then
 *    reassembles and performs a full 360° studio spin before moving on.
 * B) Full-bleed spatial acoustic atmosphere with centered typography over dark scrim.
 * C) Monumental metallic "40 h" numeral paired with a sleek profile view.
 */
export default function Technology() {
  const sectionRef = useRef(null);

  const explodeMotionRef = useRef({
    explode: 0,
    rotY: -0.35,
    rotX: 0.08,
    scale: 1,
    activePiece: -1,
    focusZoom: 0,
    calloutOpacity: 0,
  });

  // Live DOM refs updated directly inside Three.js RAF for 60fps 3D->2D leader line tracking
  const overlayRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const cardRef = useRef(null);

  const calloutRefs = useMemo(
    () => ({
      overlay: overlayRef,
      path: pathRef,
      dot: dotRef,
      ring: ringRef,
      card: cardRef,
    }),
    []
  );

  const [ancFeature, spatialFeature, batteryFeature] = TECHNOLOGY_CONTENT.features;

  useGSAP(
    () => {
      animateTechnology(sectionRef.current, explodeMotionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={TECHNOLOGY_CONTENT.id}
      aria-labelledby="technology-heading"
      className="technology"
    >
      <h2 id="technology-heading" className="sr-only">
        {TECHNOLOGY_CONTENT.sectionLabel}
      </h2>

      {/* Block A: Full-stage pinned 3D close-up disassembly + connected callout + 360° spin */}
      <article className="tech-block tech-block--disassembly">
        {/* Intro header shown at section entry, fades gently out during close-up tour */}
        <header className="container disassembly__intro">
          <span className="eyebrow">{ancFeature.eyebrow}</span>
          <h3 className="tech-block__title">{ancFeature.title}</h3>
          <p className="tech-block__description">{ancFeature.description}</p>
        </header>

        {/* Full-bleed 3D hardware stage */}
        <div className="disassembly__canvas-wrap">
          <HeadphonesStage
            mode="exploded"
            motionStateRef={explodeMotionRef}
            calloutRefs={calloutRefs}
            className="disassembly__stage"
            ariaLabel={ancFeature.visualAlt}
          />

          {/* Live 3D-projected leader line + floating piece description connected to product */}
          <div ref={overlayRef} className="disassembly__callout-overlay">
            <svg
              className="disassembly__leader-svg"
              aria-hidden="true"
              focusable="false"
            >
              <path ref={pathRef} className="disassembly__leader-path" d="" />
              <circle ref={ringRef} className="disassembly__anchor-ring" r="10" cx="-100" cy="-100" />
              <circle ref={dotRef} className="disassembly__anchor-dot" r="3.5" cx="-100" cy="-100" />
            </svg>

            <div ref={cardRef} className="disassembly__callout-card">
              {ancFeature.pieces.map((piece, index) => (
                <div
                  key={piece.id}
                  className="disassembly__piece"
                  data-piece-index={index}
                >
                  <span className="disassembly__piece-count">
                    {piece.number} / 0{ancFeature.pieces.length}
                  </span>
                  <h4 className="disassembly__piece-name">{piece.name}</h4>
                  <p className="disassembly__piece-detail">{piece.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Block B: Full-bleed atmospheric spatial audio composition */}
      <article className="tech-block tech-block--fullbleed">
        <div className="tech-spatial__backdrop" aria-hidden="true">
          <div className="tech-spatial__ring tech-spatial__ring--1" />
          <div className="tech-spatial__ring tech-spatial__ring--2" />
          <div className="tech-spatial__ring tech-spatial__ring--3" />
          <div className="tech-spatial__product-ghost">
            <HeadphonesSvg view={spatialFeature.visualView} decorative />
          </div>
        </div>

        <div className="tech-spatial__scrim" aria-hidden="true" />

        <div className="container tech-spatial__content">
          <span className="eyebrow tech-reveal">{spatialFeature.eyebrow}</span>
          <h3 className="tech-block__title tech-block__title--display tech-reveal">
            {spatialFeature.title}
          </h3>
          <p className="tech-block__description tech-block__description--centered tech-reveal">
            {spatialFeature.description}
          </p>
        </div>
      </article>

      {/* Block C: Monumental 40 h stat + compact side profile */}
      <article className="tech-block tech-block--stat">
        <div className="container tech-stat__grid">
          <div className="tech-stat__copy">
            <span className="eyebrow tech-reveal">{batteryFeature.eyebrow}</span>
            <p className="tech-stat__figure text-silver tech-reveal" aria-hidden="true">
              {batteryFeature.statValue}
            </p>
            <h3 className="tech-block__title tech-reveal">{batteryFeature.title}</h3>
            <p className="tech-block__description tech-reveal">
              {batteryFeature.description}
            </p>
          </div>

          <div className="tech-stat__media tech-reveal">
            <div className="tech-parallax">
              <HeadphonesSvg
                view={batteryFeature.visualView}
                className="tech-stat__svg"
                ariaLabel={batteryFeature.visualAlt}
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
