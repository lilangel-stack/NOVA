import { lazy, Suspense } from 'react';
import HeadphonesSvg from './HeadphonesSvg.jsx';

const Headphones3D = lazy(() => import('./Headphones3D.jsx'));

const FALLBACK_VIEW = {
  hero: 'front',
  reveal: 'front',
  exploded: 'exploded',
  cta: 'front',
};

/**
 * Lazy-loaded wrapper that renders the instant inline SVG fallback while the
 * Three.js bundle loads asynchronously, preventing CLS and protecting LCP.
 */
export default function HeadphonesStage({
  productId = 'nova-pro',
  mode = 'hero',
  finish = 'silver',
  motionStateRef = null,
  calloutRefs = null,
  className = '',
  ariaLabel,
  interactive = true,
}) {
  const fallbackView = FALLBACK_VIEW[mode] || 'front';

  return (
    <Suspense
      fallback={
        <HeadphonesSvg
          view={fallbackView}
          rimLight={mode === 'cta'}
          className={className}
          ariaLabel={ariaLabel}
        />
      }
    >
      <Headphones3D
        productId={productId}
        mode={mode}
        finish={finish}
        motionStateRef={motionStateRef}
        calloutRefs={calloutRefs}
        className={className}
        ariaLabel={ariaLabel}
        interactive={interactive}
      />
    </Suspense>
  );
}
