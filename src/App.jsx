import { useRef } from 'react';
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
import { SITE_META } from './data/content.js';

export default function App() {
  const navRef = useRef(null);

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
        <FinalCTA />
      </main>

      <Footer />
    </LenisProvider>
  );
}
