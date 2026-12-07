import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Cable,
  Check,
  Cpu,
  Disc,
  Headphones,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Speaker,
  Truck,
} from 'lucide-react';
import Button from '../components/Button.jsx';
import Footer from '../components/Footer.jsx';
import HeadphonesStage from '../components/HeadphonesStage.jsx';
import { BUY_PAGE_CONTENT, SITE_META } from '../data/content.js';
import { getProductById } from '../data/products.js';

const ICON_MAP = {
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Briefcase,
  Cable,
  BookOpen,
  Disc,
  Speaker,
  Cpu,
};

/**
 * Dedicated product purchase page supporting every NOVA ecosystem product.
 * Displays the live interactive 3D studio showcase, live finish color switching,
 * price, quantity configurator, conceptual confirmation, and box contents.
 */
export default function BuyPage({ productId = 'nova-pro', initialFinish = null, onBack }) {
  const product = getProductById(productId);
  const validInitial =
    initialFinish && product.finishes.some((f) => f.id === initialFinish)
      ? initialFinish
      : product.finishes[0].id;
  const [selectedFinish, setSelectedFinish] = useState(validInitial);
  const [quantity, setQuantity] = useState(1);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setSelectedFinish(validInitial);
    setQuantity(1);
    setOrderConfirmed(false);
  }, [product, validInitial]);

  const currentFinish =
    product.finishes.find((f) => f.id === selectedFinish) || product.finishes[0];
  const totalPrice = product.unitPrice * quantity;

  return (
    <div className="buy-page">
      <a className="skip-link" href="#buy-main-content">
        {SITE_META.skipToContent}
      </a>

      {/* Minimalist purchase header */}
      <header className="navbar">
        <div className="container navbar__inner">
          <button type="button" className="buy-header__back" onClick={onBack}>
            <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>Volver a la tienda</span>
          </button>

          <span className="navbar__brand-text" aria-label={product.name}>
            {SITE_META.brand}
          </span>
        </div>
      </header>

      <main id="buy-main-content" tabIndex={-1} className="buy-main">
        {/* Product showcase & configurator */}
        <section
          aria-labelledby="buy-page-heading"
          className="container buy-hero"
        >
          <div className="buy-hero__visual">
            <div className="buy-hero__glow" aria-hidden="true" />
            <HeadphonesStage
              productId={product.id}
              mode="cta"
              finish={selectedFinish}
              className="buy-hero__stage"
              ariaLabel={`Modelo 3D interactivo de ${product.name}`}
            />
          </div>

          <div className="buy-hero__panel">
            <span className="eyebrow">{product.badge}</span>
            <h1 id="buy-page-heading" className="buy-hero__title">
              Comprar {product.name}
            </h1>
            <p className="buy-hero__subtitle">{product.subtitle}</p>

            <div className="buy-hero__price-block hairline-bottom">
              <p className="buy-hero__price text-silver">
                ${product.unitPrice} {product.currency}
              </p>
              <p className="buy-hero__price-note">{BUY_PAGE_CONTENT.priceNote}</p>
            </div>

            {/* Finish selector — updates the live 3D PBR model color */}
            <div className="buy-option">
              <span className="buy-option__label">
                {BUY_PAGE_CONTENT.finishLabel}:{' '}
                <strong className="buy-option__value">{currentFinish.name}</strong>
              </span>
              <div className="buy-finishes" role="group" aria-label={BUY_PAGE_CONTENT.finishLabel}>
                {product.finishes.map((finish) => {
                  const active = finish.id === selectedFinish;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      className={`buy-finish-btn ${active ? 'buy-finish-btn--active' : ''}`}
                      aria-pressed={active}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX ? `${e.clientX - rect.left}px` : '50%';
                        const y = e.clientY ? `${e.clientY - rect.top}px` : '50%';
                        e.currentTarget.style.setProperty('--rx', x);
                        e.currentTarget.style.setProperty('--ry', y);
                        setSelectedFinish(finish.id);
                        setOrderConfirmed(false);
                      }}
                    >
                      <span
                        className="buy-finish-btn__swatch"
                        style={{ backgroundColor: finish.swatch }}
                        aria-hidden="true"
                      />
                      <span className="pill-label">{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity selector & dynamic total */}
            <div className="buy-summary-row">
              <div className="buy-option">
                <span className="buy-option__label">{BUY_PAGE_CONTENT.quantityLabel}</span>
                <div className="buy-qty">
                  <button
                    type="button"
                    className="buy-qty__btn"
                    aria-label="Disminuir cantidad"
                    disabled={quantity <= 1}
                    onClick={() => {
                      setQuantity((q) => Math.max(1, q - 1));
                      setOrderConfirmed(false);
                    }}
                  >
                    <Minus size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <span className="buy-qty__value" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    className="buy-qty__btn"
                    aria-label="Aumentar cantidad"
                    disabled={quantity >= 5}
                    onClick={() => {
                      setQuantity((q) => Math.min(5, q + 1));
                      setOrderConfirmed(false);
                    }}
                  >
                    <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="buy-total">
                <span className="buy-option__label">{BUY_PAGE_CONTENT.totalLabel}</span>
                <p className="buy-total__value">
                  ${totalPrice} {product.currency}
                </p>
              </div>
            </div>

            {/* Primary CTA or conceptual confirmation */}
            {!orderConfirmed ? (
              <div className="buy-hero__cta">
                <Button
                  variant="primary"
                  onClick={() => setOrderConfirmed(true)}
                >
                  {BUY_PAGE_CONTENT.confirmButtonLabel}
                </Button>
              </div>
            ) : (
              <div className="buy-confirmation" role="status" aria-live="polite">
                <div className="buy-confirmation__header">
                  <Check size={18} strokeWidth={2} aria-hidden="true" />
                  <h2 className="buy-confirmation__title">
                    {BUY_PAGE_CONTENT.confirmation.title}
                  </h2>
                </div>
                <p className="buy-confirmation__meta">
                  {quantity} × {product.name} · {currentFinish.name} · ${totalPrice}{' '}
                  {product.currency}
                </p>
                <p className="buy-confirmation__detail">
                  {BUY_PAGE_CONTENT.confirmation.detail}
                </p>
                <button
                  type="button"
                  className="buy-confirmation__reset"
                  onClick={() => setOrderConfirmed(false)}
                >
                  {BUY_PAGE_CONTENT.confirmation.resetLabel}
                </button>
              </div>
            )}

            {/* Service perks */}
            <ul className="buy-perks hairline-top">
              {BUY_PAGE_CONTENT.perks.map((perk) => {
                const Icon = ICON_MAP[perk.icon];
                return (
                  <li key={perk.id} className="buy-perk">
                    {Icon && <Icon size={17} strokeWidth={1.6} aria-hidden="true" />}
                    <span>{perk.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* What's in the box */}
        <section
          aria-labelledby="in-the-box-heading"
          className="buy-box hairline-top"
        >
          <div className="container">
            <h2 id="in-the-box-heading" className="buy-box__title">
              {BUY_PAGE_CONTENT.inTheBoxTitle}
            </h2>

            <ul className="buy-box__grid">
              {product.inTheBox.map((item) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <li key={item.id} className="buy-box__item">
                    <span className="buy-box__icon" aria-hidden="true">
                      {Icon && <Icon size={22} strokeWidth={1.55} />}
                    </span>
                    <div className="buy-box__copy">
                      <h3 className="buy-box__item-name">{item.name}</h3>
                      <p className="buy-box__item-desc">{item.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
