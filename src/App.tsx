import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ContactSection } from './components/ContactSection';
import { QuickView } from './components/QuickView';
import { CartProvider } from './context/CartContext';
import { scrollToTop, useLenis } from './lib/scroll';
import About from './pages/About';
import CustomBouquets from './pages/CustomBouquets';
import ExoticBouquets from './pages/ExoticBouquets';
import Home from './pages/Home';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollToTop();
  }, [pathname]);
  return null;
}

export default function App() {
  useLenis();
  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/custom-bouquets" element={<CustomBouquets />} />
            <Route path="/exotic-bouquets" element={<ExoticBouquets />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <ContactSection />
        <Footer />
        <CartDrawer />
        <QuickView />
      </HashRouter>
    </CartProvider>
  );
}
