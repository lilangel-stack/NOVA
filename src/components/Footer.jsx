import { FOOTER_CONTENT } from '../data/content.js';

/**
 * Minimalist footer with conceptual product disclaimer.
 */
export default function Footer() {
  return (
    <footer className="footer hairline-top">
      <div className="container footer__inner">
        <div className="footer__identity">
          <span className="footer__brand">{FOOTER_CONTENT.brand}</span>
          <p className="footer__disclaimer">{FOOTER_CONTENT.disclaimer}</p>
        </div>
        <p className="footer__copyright">{FOOTER_CONTENT.copyright}</p>
      </div>
    </footer>
  );
}
