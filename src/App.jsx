import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkSection from './components/WorkSection';
import ServicesSection from './components/ServicesSection';
import ChapterScroll from './components/ChapterScroll';
import OccasionsSection from './components/OccasionsSection';
import QuoteEstimator from './components/QuoteEstimator';
import PricingSection from './components/PricingSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PriceFlexRail from './components/PriceFlexRail';
import MobileWhatsAppFab from './components/MobileWhatsAppFab';

export default function App() {
  const [quotePreset, setQuotePreset] = useState(null);

  const handleAddToQuote = (category, optionId) => {
    setQuotePreset({ category, optionId, nonce: Date.now() });
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <WorkSection onAddToQuote={handleAddToQuote} />
        <ServicesSection onAddToQuote={handleAddToQuote} />
        <ChapterScroll />
        <OccasionsSection />
        <QuoteEstimator preset={quotePreset} />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <PriceFlexRail />
      <MobileWhatsAppFab />
    </div>
  );
}
