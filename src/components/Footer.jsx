import { ArrowUp, Code2, Mail, Sparkles } from 'lucide-react';
import { FOOTER_CONTENT } from '../data/content.js';
import { useLenis } from '../hooks/useLenis.js';

/**
 * Elaborated dark-luxury NOVA Audio footer with ecosystem navigation,
 * smooth scroll-to-top control, author credits (Ángel Flórez), and conceptual notice.
 */
export default function Footer() {
  const { scrollTo } = useLenis();

  const handleBackToTop = () => {
    if (scrollTo) {
      scrollTo(0, { offset: 0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHashLink = (event, href) => {
    event.preventDefault();
    if (href === '#/') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      window.dispatchEvent(new Event('popstate'));
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    if (window.location.hash !== href) {
      window.location.hash = href;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <footer className="footer hairline-top">
      <div className="container">
        {/* Top brand bar + back-to-top action */}
        <div className="footer__top hairline-bottom">
          <div className="footer__brand-block">
            <a
              href="#/"
              className="footer__brand-link"
              aria-label="Ir al inicio de Tienda NOVA"
              onClick={(e) => handleHashLink(e, '#/')}
            >
              <span className="navbar__brand-mark" aria-hidden="true" />
              <span className="footer__brand">{FOOTER_CONTENT.brand}</span>
            </a>
            <p className="footer__tagline">{FOOTER_CONTENT.tagline}</p>
          </div>

          <button
            type="button"
            className="footer__top-btn"
            onClick={handleBackToTop}
          >
            <span>{FOOTER_CONTENT.backToTopLabel}</span>
            <ArrowUp size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Multi-column navigation + Author card */}
        <div className="footer__main">
          <div className="footer__columns">
            {FOOTER_CONTENT.columns.map((col) => (
              <nav
                key={col.id}
                aria-label={col.title}
                className="footer__col"
              >
                <h2 className="footer__col-title">{col.title}</h2>
                <ul className="footer__col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="footer__link"
                        onClick={(e) => handleHashLink(e, link.href)}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Author signature & technical credits */}
          <aside className="footer__author" aria-label="Créditos de desarrollo">
            <span className="footer__author-eyebrow">
              <Sparkles size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>{FOOTER_CONTENT.author.eyebrow}</span>
            </span>

            <p className="footer__author-name text-silver">
              {FOOTER_CONTENT.author.name}
            </p>
            <p className="footer__author-role">{FOOTER_CONTENT.author.role}</p>

            <a
              href={`mailto:${FOOTER_CONTENT.author.email}`}
              className="footer__author-contact"
            >
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{FOOTER_CONTENT.author.email}</span>
            </a>

            <p className="footer__author-stack">
              <Code2 size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{FOOTER_CONTENT.author.stack}</span>
            </p>
          </aside>
        </div>

        {/* Bottom legal & copyright strip */}
        <div className="footer__bottom hairline-top">
          <p className="footer__disclaimer">{FOOTER_CONTENT.disclaimer}</p>
          <p className="footer__copyright">{FOOTER_CONTENT.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
