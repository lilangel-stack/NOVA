import { useRef } from 'react';
import SectionTitle from '../components/SectionTitle.jsx';
import HeadphonesRender from '../components/HeadphonesRender.jsx';
import { DESIGN_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateDesign } from '../animations/scrollAnimations.js';

const DESIGN_SHOT_MAP = {
  metallic: 'metallic',
  materials: 'side',
  craftsmanship: 'detail',
  ergonomics: 'ergonomics',
};

/**
 * S5 · Design and Materials
 * Asymmetric editorial flow with generous negative space, bespoke 3D studio renders,
 * legible minimalist captions, and subtle differential parallax across layers.
 */
export default function Design({
  productId = 'nova-pro',
  content = DESIGN_CONTENT,
}) {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateDesign(sectionRef.current);
    },
    { scope: sectionRef, dependencies: [productId] }
  );

  return (
    <section
      ref={sectionRef}
      id={content.id}
      aria-labelledby="design-heading"
      className="design"
    >
      <div className="container container--wide">
        <div className="design__header">
          <SectionTitle
            id="design-heading"
            title={content.sectionLabel}
            size="h2"
          />
        </div>

        <div className="design__editorial">
          {content.items.map((item, index) => {
            const isOffset = index % 2 === 1;
            const speed = isOffset ? 'medium' : 'slow';

            return (
              <article
                key={item.id}
                data-parallax-speed={speed}
                className={`design-item design-item--${item.id} ${
                  isOffset ? 'design-item--offset' : ''
                }`}
              >
                <div className="design-item__media design-reveal">
                  <div className="design-item__media-inner">
                    <HeadphonesRender
                      productId={productId}
                      shot={DESIGN_SHOT_MAP[item.id] || 'metallic'}
                      className="design-item__svg"
                      ariaLabel={item.visualAlt}
                    />
                  </div>
                </div>

                <div className="design-item__caption design-reveal">
                  <span className="design-item__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="design-item__title">{item.title}</h3>
                  <p className="design-item__description">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
