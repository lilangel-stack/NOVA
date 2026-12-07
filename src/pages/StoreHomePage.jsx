import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Button from '../components/Button.jsx';
import Footer from '../components/Footer.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import HeadphonesSvg from '../components/HeadphonesSvg.jsx';
import { PRODUCTS, STORE_HOME_CONTENT } from '../data/products.js';
import { SITE_META } from '../data/content.js';

/**
 * NOVA E-Commerce Store Home Page.
 * Features a dark luxury store header, interactive category filters,
 * high-res 3D PBR studio renders for every NOVA ecosystem product,
 * and a live 3D spotlight entry into the full NOVA PRO cinematographic showcase.
 */
export default function StoreHomePage({ onOpenProductLanding, onBuyProduct }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [catalogShots, setCatalogShots] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    let active = true;

    import('../three/renderStudioShots.js')
      .then(({ getCatalogShots }) => getCatalogShots())
      .then((shots) => {
        if (active && shots) {
          setCatalogShots(shots);
        }
      })
      .catch(() => {
        // Fallback silently if WebGL is unavailable
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="store-page">
      <a className="skip-link" href="#store-main-content">
        {SITE_META.skipToContent}
      </a>

      {/* Store navigation bar */}
      <header className="navbar">
        <div className="container navbar__inner">
          <button
            type="button"
            className="navbar__brand"
            aria-label="Tienda NOVA"
            onClick={() => setActiveCategory('all')}
          >
            <span className="navbar__brand-mark" aria-hidden="true" />
            <span className="navbar__brand-text">{SITE_META.brand}</span>
          </button>

          <nav className="navbar__nav" aria-label="Categorías de la tienda">
            <ul className="navbar__links">
              {STORE_HOME_CONTENT.navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className={`navbar__link ${
                      activeCategory === link.id ? 'navbar__link--active' : ''
                    }`}
                    onClick={() => setActiveCategory(link.id)}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>

            <Button variant="compact" onClick={() => onOpenProductLanding('nova-pro')}>
              NOVA PRO 3D
            </Button>
          </nav>
        </div>
      </header>

      <main id="store-main-content" tabIndex={-1} className="store-main">
        {/* Store Hero Header */}
        <section aria-labelledby="store-heading" className="container store-hero">
          <div className="store-hero__left">
            <span className="eyebrow">{STORE_HOME_CONTENT.eyebrow}</span>
            <h1 id="store-heading" className="store-hero__title">
              <span className="text-silver">{STORE_HOME_CONTENT.title}</span>
            </h1>
          </div>

          <div className="store-hero__right">
            <p className="store-hero__subtitle">{STORE_HOME_CONTENT.subtitle}</p>
            <button
              type="button"
              className="store-hero__link"
              onClick={() => onOpenProductLanding('nova-pro')}
            >
              <span>Explorar presentación NOVA PRO</span>
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Category Filter Strip */}
        <section aria-label="Filtrar por categoría" className="container store-categories">
          <div className="store-categories__rail" role="tablist" aria-label="Categorías">
            {STORE_HOME_CONTENT.categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`store-cat-pill ${selected ? 'store-cat-pill--active' : ''}`}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX ? `${e.clientX - rect.left}px` : '50%';
                    const y = e.clientY ? `${e.clientY - rect.top}px` : '50%';
                    e.currentTarget.style.setProperty('--rx', x);
                    e.currentTarget.style.setProperty('--ry', y);
                    setActiveCategory(cat.id);
                  }}
                >
                  <span className="pill-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Latest Products Grid with 3D PBR Studio Renders */}
        <section aria-labelledby="store-latest-heading" className="container store-catalog">
          <header className="store-catalog__header">
            <h2 id="store-latest-heading" className="store-catalog__title">
              <span>{STORE_HOME_CONTENT.latestHeading}</span>{' '}
              <span className="store-catalog__muted">
                {STORE_HOME_CONTENT.latestSubheading}
              </span>
            </h2>
          </header>

          <div className="store-grid">
            {filteredProducts.map((product) => {
              const shot = catalogShots?.[product.id];
              return (
                <article key={product.id} className="store-card">
                  <div className="store-card__top">
                    <span className="store-card__badge">{product.badge}</span>
                    <h3 className="store-card__name">{product.name}</h3>
                    <p className="store-card__price">
                      Desde ${product.unitPrice} {product.currency}
                    </p>
                    <p className="store-card__tagline">{product.tagline}</p>
                  </div>

                  <div className="store-card__media">
                    {shot ? (
                      <img
                        src={shot.src}
                        width={shot.width}
                        height={shot.height}
                        alt={`Render 3D de ${product.name}`}
                        decoding="async"
                        className="store-card__render"
                      />
                    ) : (
                      <HeadphonesSvg
                        view="front"
                        className="store-card__render"
                        ariaLabel={product.name}
                      />
                    )}
                  </div>

                  <div className="store-card__actions">
                    <Button
                      variant="primary"
                      onClick={() => onBuyProduct(product.id)}
                    >
                      Comprar
                    </Button>
                    {product.hasLandingExperience && (
                      <Button
                        variant="ghost"
                        onClick={() => onOpenProductLanding(product.id)}
                      >
                        Descubrir
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Featured NOVA PRO Cinematographic 3D Spotlight */}
        <section
          aria-labelledby="store-spotlight-heading"
          className="store-spotlight hairline-top"
        >
          <div className="container store-spotlight__grid">
            <div className="store-spotlight__copy">
              <span className="eyebrow">{STORE_HOME_CONTENT.spotlight.eyebrow}</span>
              <h2 id="store-spotlight-heading" className="store-spotlight__title">
                {STORE_HOME_CONTENT.spotlight.title}
              </h2>
              <p className="store-spotlight__subtitle">
                {STORE_HOME_CONTENT.spotlight.subtitle}
              </p>
              <div className="store-spotlight__actions">
                <Button variant="primary" onClick={() => onOpenProductLanding('nova-pro')}>
                  {STORE_HOME_CONTENT.spotlight.ctaExplore}
                </Button>
                <Button variant="ghost" onClick={() => onBuyProduct('nova-pro')}>
                  {STORE_HOME_CONTENT.spotlight.ctaBuy}
                </Button>
              </div>
            </div>

            <div className="store-spotlight__visual">
              <HeadphonesStage
                productId="nova-pro"
                mode="cta"
                className="store-spotlight__stage"
                ariaLabel="Modelo 3D interactivo de NOVA PRO"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
