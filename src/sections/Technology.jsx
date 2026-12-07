import { useMemo, useRef } from 'react';
import HeadphonesRender from '../components/HeadphonesRender.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { TECHNOLOGY_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateTechnology } from '../animations/scrollAnimations.js';

/**
 * S3 · Technology
 * Three deliberately contrasting editorial compositions:
 * A) Full-stage pinned 3D disassembly: zooms close into each internal component
 *    with a live 3D-connected leader line and description, then reassembles and
 *    performs a full 360° studio spin before transitioning on.
 * B) Full-bleed atmospheric 3D render with centered typography over dark scrim.
 * C) Monumental metallic stat paired with a sleek 3D profile render.
 */
export default function Technology({
  productId = 'nova-pro',
  content = TECHNOLOGY_CONTENT,
}) {
  const sectionRef = useRef(null);

  const explodeMotionRef = useRef({
    explode: 0,
    rotY: -0.35,
    rotX: 0.08,
    scale: 0.48,
    posY: -0.42,
    activePiece: -1,
    focusZoom: 0,
    calloutOpacity: 0,
  });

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

  const [featureA, featureB, featureC] = content.features;

  useGSAP(
    () => {
      animateTechnology(sectionRef.current, explodeMotionRef.current);
    },
    { scope: sectionRef, dependencies: [productId] }
  );

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="technology-heading"
      className="technology"
    >
      <h2 id="technology-heading" className="sr-only">
        {content.sectionLabel}
      </h2>

      {/* Block A: Full-stage pinned 3D close-up disassembly + connected callout + 360° spin */}
      <article className="tech-block tech-block--disassembly">
        <header className="container disassembly__intro">
          <span className="eyebrow">{featureA.eyebrow}</span>
          <h3 className="tech-block__title">{featureA.title}</h3>
          <p className="tech-block__description">{featureA.description}</p>
        </header>

        <div className="disassembly__canvas-wrap">
          <HeadphonesStage
            productId={productId}
            mode="exploded"
            motionStateRef={explodeMotionRef}
            calloutRefs={calloutRefs}
            className="disassembly__stage"
            ariaLabel={featureA.visualAlt}
          />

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
              {featureA.pieces.map((piece, index) => (
                <div
                  key={piece.id}
                  className="disassembly__piece"
                  data-piece-index={index}
                >
                  <span className="disassembly__piece-count">
                    {piece.number} / 0{featureA.pieces.length}
                  </span>
                  <h4 className="disassembly__piece-name">{piece.name}</h4>
                  <p className="disassembly__piece-detail">{piece.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Block B: Full-bleed atmospheric 3D composition */}
      <article className="tech-block tech-block--fullbleed">
        <div className="tech-spatial__backdrop" aria-hidden="true">
          <div className="tech-spatial__ring tech-spatial__ring--1" />
          <div className="tech-spatial__ring tech-spatial__ring--2" />
          <div className="tech-spatial__ring tech-spatial__ring--3" />
          <div className="tech-spatial__product-ghost">
            <HeadphonesRender productId={productId} shot="spatial" decorative />
          </div>
        </div>

        <div className="tech-spatial__scrim" aria-hidden="true" />

        <div className="container tech-spatial__content">
          <span className="eyebrow tech-reveal">{featureB.eyebrow}</span>
          <h3 className="tech-block__title tech-block__title--display tech-reveal">
            {featureB.title}
          </h3>
          <p className="tech-block__description tech-block__description--centered tech-reveal">
            {featureB.description}
          </p>
        </div>
      </article>

      {/* Block C: Monumental stat + 3D profile render */}
      <article className="tech-block tech-block--stat">
        <div className="container tech-stat__grid">
          <div className="tech-stat__copy">
            <span className="eyebrow tech-reveal">{featureC.eyebrow}</span>
            <p className="tech-stat__figure text-silver tech-reveal" aria-hidden="true">
              {featureC.statValue}
            </p>
            <h3 className="tech-block__title tech-reveal">{featureC.title}</h3>
            <p className="tech-block__description tech-reveal">
              {featureC.description}
            </p>
          </div>

          <div className="tech-stat__media tech-reveal">
            <div className="tech-parallax">
              <HeadphonesRender
                productId={productId}
                shot="side"
                className="tech-stat__svg"
                ariaLabel={featureC.visualAlt}
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
