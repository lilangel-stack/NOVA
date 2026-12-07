import { forwardRef, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './Button.jsx';
import { NAVBAR_CONTENT } from '../data/content.js';
import { useLenis } from '../hooks/useLenis.js';

const PINNED_ANCHORS = new Set(['#producto', '#tecnologia', '#inmersion']);

/**
 * Fixed minimal translucent navbar with smooth Lenis anchor navigation
 * and an accessible mobile navigation drawer (Escape close + focus return).
 */
const Navbar = forwardRef(function Navbar({ onOpenStore }, ref) {
  const { scrollTo, stop, start } = useLenis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleBtnRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  // Turn header transparent once scrolling starts so it never interferes with sticky/pinned stages
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape and manage focus / scroll lock
  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus to first interactive item inside drawer
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 40);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.body.style.overflow = previousOverflow;
      start();
    };
  }, [menuOpen, stop, start]);

  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    const wasOpen = menuOpen;
    if (wasOpen) {
      setMenuOpen(false);
    }

    const offset = PINNED_ANCHORS.has(href) ? 0 : -64;

    if (href === '#inicio') {
      scrollTo(0, { offset: 0 });
      return;
    }

    // Slight delay when closing mobile drawer so body scroll lock releases cleanly
    if (wasOpen) {
      window.setTimeout(() => scrollTo(href, { offset }), 60);
    } else {
      scrollTo(href, { offset });
    }
  };

  return (
    <header
      ref={ref}
      className={`navbar ${isScrolled && !menuOpen ? 'navbar--transparent' : ''}`.trim()}
    >
      <div className="container navbar__inner">
        <a
          href="#inicio"
          className="navbar__brand"
          aria-label={onOpenStore ? 'Volver a la tienda NOVA' : NAVBAR_CONTENT.brandAriaLabel}
          onClick={(e) => {
            if (onOpenStore) {
              e.preventDefault();
              onOpenStore();
              return;
            }
            handleAnchorClick(e, '#inicio');
          }}
        >
          <span className="navbar__brand-mark" aria-hidden="true" />
          <span className="navbar__brand-text">{NAVBAR_CONTENT.brand}</span>
        </a>

        <nav
          className="navbar__nav"
          aria-label={NAVBAR_CONTENT.navAriaLabel}
        >
          <ul className="navbar__links">
            {NAVBAR_CONTENT.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="navbar__link"
                  onClick={(e) => handleAnchorClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <Button
            variant="compact"
            href={NAVBAR_CONTENT.cta.href}
            onClick={(e) => handleAnchorClick(e, NAVBAR_CONTENT.cta.href)}
          >
            {NAVBAR_CONTENT.cta.label}
          </Button>
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={
            menuOpen
              ? NAVBAR_CONTENT.menuCloseLabel
              : NAVBAR_CONTENT.menuOpenLabel
          }
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X size={22} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Accessible compact mobile navigation overlay */}
      <div
        id="mobile-navigation-drawer"
        className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav
          className="navbar__drawer-inner container"
          aria-label={NAVBAR_CONTENT.navAriaLabel}
        >
          <ul className="navbar__drawer-links">
            {NAVBAR_CONTENT.links.map((link, index) => (
              <li key={link.id}>
                <a
                  ref={index === 0 ? firstMobileLinkRef : null}
                  href={link.href}
                  className="navbar__drawer-link"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__drawer-cta">
            <Button
              variant="primary"
              href={NAVBAR_CONTENT.cta.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleAnchorClick(e, NAVBAR_CONTENT.cta.href)}
            >
              {NAVBAR_CONTENT.cta.label}
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
});

export default Navbar;
