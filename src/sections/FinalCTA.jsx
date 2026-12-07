import { useEffect, useRef, useState } from 'react';
import Button from '../components/Button.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { FINAL_CTA_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateFinalCTA } from '../animations/scrollAnimations.js';

const DEFAULT_FINISHES = [
  { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
  { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
];

/**
 * S7 · Final CTA & Interactive Color Showcase
 * Rim-lit 3D product with live metallic finish color switcher, sequential reveal
 * of title, reference price, and CTA button forwarding the selected finish to BuyPage.
 */
export default function FinalCTA({
  productId = 'nova-pro',
  content = FINAL_CTA_CONTENT,
  onBuy,
}) {
  const sectionRef = useRef(null);
  const finishes = content.finishes || DEFAULT_FINISHES;
  const [selectedFinish, setSelectedFinish] = useState(finishes[0].id);

  useEffect(() => {
    setSelectedFinish(finishes[0].id);
  }, [productId, finishes]);

  useGSAP(
    () => {
      animateFinalCTA(sectionRef.current);
    },
    { scope: sectionRef, dependencies: [productId] }
  );

  const currentFinish = finishes.find((f) => f.id === selectedFinish) || finishes[0];

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="final-cta-heading"
      className="final-cta hairline-top"
    >
      <div className="final-cta__rim-glow" aria-hidden="true" />

      <div className="container final-cta__inner">
        <div className="final-cta__product">
          <HeadphonesStage
            productId={productId}
            mode="cta"
            finish={selectedFinish}
            className="final-cta__svg"
            ariaLabel={content.productAlt}
          />
        </div>

        {/* Live 3D finish selector right inside the landing purchase section */}
        <div className="final-cta__swatches" role="group" aria-label="Seleccionar acabado">
          <div className="final-cta__swatch-list">
            {finishes.map((finish) => {
              const active = finish.id === selectedFinish;
              return (
                <button
                  key={finish.id}
                  type="button"
                  className={`final-cta__swatch-btn ${
                    active ? 'final-cta__swatch-btn--active' : ''
                  }`}
                  aria-label={finish.name}
                  aria-pressed={active}
                  onClick={() => setSelectedFinish(finish.id)}
                >
                  <span
                    className="final-cta__swatch-dot"
                    style={{ backgroundColor: finish.swatch }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
          <span className="final-cta__swatch-name">{currentFinish.name}</span>
        </div>

        <h2 id="final-cta-heading" className="final-cta__title">
          {content.title}
        </h2>

        <div className="final-cta__price-block">
          <p className="final-cta__price text-silver">{content.price}</p>
          <p className="final-cta__price-note">{content.priceNote}</p>
        </div>

        <div className="final-cta__action">
          <Button variant="primary" onClick={() => onBuy?.(selectedFinish)}>
            {content.buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
