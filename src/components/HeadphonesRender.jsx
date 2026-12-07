import { useEffect, useState } from 'react';
import HeadphonesSvg from './HeadphonesSvg.jsx';

const FALLBACK_SVG_VIEW = {
  side: 'side',
  spatial: 'front',
  immersion: 'front',
  metallic: 'front',
  detail: 'detail',
  ergonomics: 'side',
};

/**
 * Displays a crisp, photorealistic PBR 3D studio render of NOVA PRO generated
 * via the singleton offscreen Three.js photo-booth (0 persistent WebGL contexts).
 * Renders the lightweight inline SVG immediately as zero-CLS fallback while loading.
 */
export default function HeadphonesRender({
  productId = 'nova-pro',
  shot = 'metallic',
  className = '',
  ariaLabel = 'Render 3D de producto NOVA',
  decorative = false,
}) {
  const [imageData, setImageData] = useState(null);

  useEffect(() => {
    let active = true;
    setImageData(null);

    import('../three/renderStudioShots.js')
      .then(({ getStudioShots }) => getStudioShots(productId))
      .then((shots) => {
        if (active && shots && shots[shot]) {
          setImageData(shots[shot]);
        }
      })
      .catch(() => {
        // Keep SVG fallback silently if WebGL is unavailable
      });

    return () => {
      active = false;
    };
  }, [productId, shot]);

  if (!imageData) {
    return (
      <HeadphonesSvg
        view={FALLBACK_SVG_VIEW[shot] || 'front'}
        rimLight={shot === 'spatial' || shot === 'immersion' || shot === 'metallic'}
        className={className}
        ariaLabel={ariaLabel}
        decorative={decorative}
      />
    );
  }

  return (
    <img
      src={imageData.src}
      width={imageData.width}
      height={imageData.height}
      alt={decorative ? '' : ariaLabel}
      aria-hidden={decorative ? 'true' : undefined}
      decoding="async"
      className={`headphones-render ${className}`.trim()}
    />
  );
}
