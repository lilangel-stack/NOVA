import { useRef } from 'react';
import {
  AudioWaveform,
  BatteryCharging,
  Bluetooth,
  Cable,
  Droplets,
  Orbit,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle.jsx';
import { SPECIFICATIONS_CONTENT } from '../data/content.js';
import { useGSAP } from '../animations/gsapSetup.js';
import { animateSpecifications } from '../animations/scrollAnimations.js';

const ICON_MAP = {
  Bluetooth,
  AudioWaveform,
  Orbit,
  BatteryCharging,
  Cable,
  Droplets,
};

/**
 * S6 · Specifications
 * Clean, highly scannable hairline-divided 2-column list with discreet Lucide icons
 * and a restrained cascading reveal on viewport entry.
 */
export default function Specifications() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      animateSpecifications(sectionRef.current);
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id={SPECIFICATIONS_CONTENT.id}
      aria-labelledby="specs-heading"
      className="specs hairline-top"
    >
      <div className="container">
        <div className="specs__header">
          <SectionTitle
            id="specs-heading"
            title={SPECIFICATIONS_CONTENT.sectionLabel}
            size="h2"
          />
        </div>

        <ul className="specs__grid">
          {SPECIFICATIONS_CONTENT.items.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <li key={item.id} className="spec-item">
                <span className="spec-item__icon" aria-hidden="true">
                  {Icon && <Icon size={20} strokeWidth={1.6} />}
                </span>
                <span className="spec-item__label">{item.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
