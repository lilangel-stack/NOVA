import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Button from '../components/Button.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { FINAL_CTA_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateFinalCTA } from '../animations/scrollAnimations.js';
import { useLenis } from '../hooks/useLenis.js';

/**
 * S7 · Final CTA
 * Rim-lit silver product showcase followed by a sequential reveal of title,
 * reference price, and primary CTA button (opening an accessible conceptual dialog).
 */
export default function FinalCTA() {
  const sectionRef = useRef(null);
  const triggerBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { stop, start } = useLenis();

  useGSAP(
    () => {
      animateFinalCTA(sectionRef.current);
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (!modalOpen) return undefined;

    stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      start();
    };
  }, [modalOpen, stop, start]);

  const handleCloseModal = () => {
    setModalOpen(false);
    triggerBtnRef.current?.focus();
  };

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
          <Button
            ref={triggerBtnRef}
            variant="primary"
            onClick={() => setModalOpen(true)}
          >
            {FINAL_CTA_CONTENT.buttonLabel}
          </Button>
        </div>
      </div>

      {/* Sober accessible dialog for the fictional product CTA */}
      {modalOpen && (
        <div
          className="cta-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cta-modal-title"
          aria-describedby="cta-modal-desc"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseModal();
            }
          }}
        >
          <div className="cta-modal__panel">
            <button
              type="button"
              className="cta-modal__icon-close"
              aria-label={FINAL_CTA_CONTENT.modal.closeLabel}
              onClick={handleCloseModal}
            >
              <X size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <h3 id="cta-modal-title" className="cta-modal__title">
              {FINAL_CTA_CONTENT.modal.title}
            </h3>
            <p id="cta-modal-desc" className="cta-modal__description">
              {FINAL_CTA_CONTENT.modal.description}
            </p>
            <p className="cta-modal__price">
              {FINAL_CTA_CONTENT.modal.priceLabel}
            </p>

            <div className="cta-modal__actions">
              <Button
                ref={closeBtnRef}
                variant="primary"
                onClick={handleCloseModal}
              >
                {FINAL_CTA_CONTENT.modal.closeLabel}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
