import { useCallback, useEffect, useRef, useState } from 'react';
import { LenisProvider } from './hooks/useLenis.js';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import ProductReveal from './sections/ProductReveal.jsx';
import Technology from './sections/Technology.jsx';
import Immersion from './sections/Immersion.jsx';
import Design from './sections/Design.jsx';
import Specifications from './sections/Specifications.jsx';
import FinalCTA from './sections/FinalCTA.jsx';
import BuyPage from './pages/BuyPage.jsx';
import { SITE_META } from './data/content.js';

const BUY_HASH = '#/comprar-nova-pro';

export default function App() {
  const navRef = useRef(null);
  const [isBuyPage, setIsBuyPage] = useState(
    () => typeof window !== 'undefined' && window.location.hash === BUY_HASH
  );

  useEffect(() => {
    const syncFromHash = () => {
      setIsBuyPage(window.location.hash === BUY_HASH);
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  const handleOpenBuyPage = useCallback(() => {
    if (window.location.hash !== BUY_HASH) {
      window.history.pushState(null, '', BUY_HASH);
    }
    setIsBuyPage(true);
  }, []);

  const handleBackToLanding = useCallback(() => {
    if (window.location.hash === BUY_HASH) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setIsBuyPage(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (isBuyPage) {
    return <BuyPage onBack={handleBackToLanding} />;
  }

  return (
    <LenisProvider>
      <a className="skip-link" href="#main-content">
        {SITE_META.skipToContent}
      </a>

      <Navbar ref={navRef} />

      <main id="main-content" tabIndex={-1}>
        <Hero navRef={navRef} />
        <ProductReveal />
        <Technology />
        <Immersion />
        <Design />
        <Specifications />
        <FinalCTA onBuy={handleOpenBuyPage} />
      </main>

      <Footer />
    </LenisProvider>
  );
}
