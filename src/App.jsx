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
import StoreHomePage from './pages/StoreHomePage.jsx';
import { SITE_META } from './data/content.js';

function parseRouteFromHash() {
  if (typeof window === 'undefined') {
    return { view: 'store', productId: 'nova-pro' };
  }
  const hash = window.location.hash || '';
  if (hash === '#/producto/nova-pro') {
    return { view: 'landing', productId: 'nova-pro' };
  }
  if (hash.startsWith('#/comprar/')) {
    const id = hash.replace('#/comprar/', '').trim() || 'nova-pro';
    return { view: 'buy', productId: id };
  }
  if (hash === '#/comprar-nova-pro') {
    return { view: 'buy', productId: 'nova-pro' };
  }
  return { view: 'store', productId: 'nova-pro' };
}

export default function App() {
  const navRef = useRef(null);
  const [route, setRoute] = useState(parseRouteFromHash);

  useEffect(() => {
    const sync = () => setRoute(parseRouteFromHash());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const navigate = useCallback((nextHash, nextRoute) => {
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname + window.location.search);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenStore = useCallback(() => {
    navigate('', { view: 'store', productId: 'nova-pro' });
  }, [navigate]);

  const handleOpenProductLanding = useCallback(() => {
    navigate('#/producto/nova-pro', { view: 'landing', productId: 'nova-pro' });
  }, [navigate]);

  const handleBuyProduct = useCallback(
    (productId = 'nova-pro') => {
      navigate(`#/comprar/${productId}`, { view: 'buy', productId });
    },
    [navigate]
  );

  if (route.view === 'store') {
    return (
      <StoreHomePage
        onOpenProductLanding={handleOpenProductLanding}
        onBuyProduct={handleBuyProduct}
      />
    );
  }

  if (route.view === 'buy') {
    return (
      <BuyPage
        productId={route.productId}
        onBack={handleOpenStore}
      />
    );
  }

  return (
    <LenisProvider>
      <a className="skip-link" href="#main-content">
        {SITE_META.skipToContent}
      </a>

      <Navbar ref={navRef} onOpenStore={handleOpenStore} />

      <main id="main-content" tabIndex={-1}>
        <Hero navRef={navRef} />
        <ProductReveal />
        <Technology />
        <Immersion />
        <Design />
        <Specifications />
        <FinalCTA onBuy={() => handleBuyProduct('nova-pro')} />
      </main>

      <Footer />
    </LenisProvider>
  );
}
