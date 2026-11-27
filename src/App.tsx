import { MotionConfig } from 'motion/react';
import { CartProvider } from './context/CartContext';
import { BRAND_IMAGES } from './data/menuData';
import { SplashLoader } from './components/SplashLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { DealsSections } from './components/DealsSections';
import { AboutAndContact } from './components/AboutAndContact';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <div className="min-h-screen bg-charcoal-950 text-stone-100 selection:bg-gold-400 selection:text-charcoal-950">
          <SplashLoader />
          <Navbar />
          <main>
            <HeroSection heroImage={BRAND_IMAGES.heroFeast} />
            <MenuSection />
            <CustomerReviewsSection />
            <DealsSections />
            <AboutAndContact />
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </MotionConfig>
  );
}
