import { useRef } from 'react';
import Button from '../components/Button.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { FINAL_CTA_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateFinalCTA } from '../animations/scrollAnimations.js';

/**
 * S7 · Final CTA
 * Rim-lit silver 3D product showcase followed by a sequential reveal of title,
 * reference price, and primary CTA button that opens the dedicated NOVA PRO buy page.
 */
export default function FinalCTA({ onBuy }) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateFinalCTA(sectionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={FINAL_CTA_CONTENT.id}
      aria-labelledby="final-cta-heading"
      className="final-cta hairline-top"
    >
      <div className="final-cta__rim-glow" aria-hidden="true" />

      <div className="container final-cta__inner">
        <div className="final-cta__product">
          <HeadphonesStage
            mode="cta"
            className="final-cta__svg"
            ariaLabel={FINAL_CTA_CONTENT.productAlt}
          />
        </div>

        <h2 id="final-cta-heading" className="final-cta__title">
          {FINAL_CTA_CONTENT.title}
        </h2>

        <div className="final-cta__price-block">
          <p className="final-cta__price text-silver">{FINAL_CTA_CONTENT.price}</p>
          <p className="final-cta__price-note">{FINAL_CTA_CONTENT.priceNote}</p>
        </div>

        <div className="final-cta__action">
          <Button variant="primary" onClick={onBuy}>
            {FINAL_CTA_CONTENT.buttonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
