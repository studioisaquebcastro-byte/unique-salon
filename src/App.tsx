import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ComboHighlight } from './components/ComboHighlight';
import { GalleryAndTestimonials } from './components/GalleryAndTestimonials';
import { LocationFaqFooter } from './components/LocationFaqFooter';
import { CookieBanner, LegalModal } from './components/LegalRgpd';

const CONSENT_STORAGE_KEY = 'unique_salon_rgpd_consent_v1';

export const App: React.FC = () => {
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!saved) {
        setShowCookieBanner(true);
      }
    } catch {
      setShowCookieBanner(true);
    }
  }, []);

  const handleConsent = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignora em modos restritos
    }
    setShowCookieBanner(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#231F1D]">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <ComboHighlight />
        <GalleryAndTestimonials />
      </main>
      <LocationFaqFooter
        onOpenLegal={(tab) => setLegalTab(tab)}
        onOpenCookieBanner={() => setShowCookieBanner(true)}
      />

      <CookieBanner
        visible={showCookieBanner}
        onAcceptAll={() => handleConsent('all')}
        onAcceptEssential={() => handleConsent('essential')}
        onOpenPrivacy={() => setLegalTab('privacy')}
      />

      <LegalModal
        activeTab={legalTab}
        onChangeTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
};

export default App;
