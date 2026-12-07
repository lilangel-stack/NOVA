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
import { getProductLanding } from './data/productLandings.js';

function parseRouteFromHash() {
  if (typeof window === 'undefined') {
    return { view: 'store', productId: 'nova-pro', finish: null };
  }
  const hash = window.location.hash || '';
  if (hash.startsWith('#/producto/')) {
    const id = hash.replace('#/producto/', '').trim() || 'nova-pro';
    return { view: 'landing', productId: id, finish: null };
  }
  if (hash.startsWith('#/comprar/')) {
    const id = hash.replace('#/comprar/', '').trim() || 'nova-pro';
    return { view: 'buy', productId: id, finish: null };
  }
  if (hash === '#/comprar-nova-pro') {
    return { view: 'buy', productId: 'nova-pro', finish: null };
  }
  return { view: 'store', productId: 'nova-pro', finish: null };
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
      window.history.pushState(
        null,
        '',
        nextHash || window.location.pathname + window.location.search
      );
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenStore = useCallback(() => {
    navigate('', { view: 'store', productId: 'nova-pro', finish: null });
  }, [navigate]);

  const handleOpenProductLanding = useCallback(
    (productId = 'nova-pro') => {
      navigate(`#/producto/${productId}`, {
        view: 'landing',
        productId,
        finish: null,
      });
    },
    [navigate]
  );

  const handleBuyProduct = useCallback(
    (productId = 'nova-pro', finish = null) => {
      navigate(`#/comprar/${productId}`, { view: 'buy', productId, finish });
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
        initialFinish={route.finish}
        onBack={handleOpenStore}
      />
    );
  }

  const landing = getProductLanding(route.productId);

  return (
    <LenisProvider key={landing.productId}>
      <a className="skip-link" href="#main-content">
        {SITE_META.skipToContent}
      </a>

      <Navbar ref={navRef} onOpenStore={handleOpenStore} />

      <main id="main-content" tabIndex={-1}>
        <Hero
          navRef={navRef}
          productId={landing.productId}
          content={landing.hero}
        />
        <ProductReveal
          productId={landing.productId}
          content={landing.reveal}
        />
        <Technology
          productId={landing.productId}
          content={landing.technology}
        />
        <Immersion
          productId={landing.productId}
          content={landing.immersion}
        />
        <Design
          productId={landing.productId}
          content={landing.design}
        />
        <Specifications
          productId={landing.productId}
          content={landing.specifications}
        />
        <FinalCTA
          productId={landing.productId}
          content={landing.finalCta}
          onBuy={(chosenFinish) => handleBuyProduct(landing.productId, chosenFinish)}
        />
      </main>

      <Footer />
    </LenisProvider>
  );
}
