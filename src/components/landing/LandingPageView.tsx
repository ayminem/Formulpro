import React, { useState } from 'react';
import { Sector, Formulation, TechnicalGuide, NavigationTab, UserProfile } from '../../types';
import { LandingHeader } from './LandingHeader';
import { LandingHero } from './LandingHero';
import { LandingValueProp } from './LandingValueProp';
import { LandingPlatformOverview } from './LandingPlatformOverview';
import { LandingSectors } from './LandingSectors';
import { LandingFormulations } from './LandingFormulations';
import { LandingGuides } from './LandingGuides';
import { LandingToolsCalculator } from './LandingToolsCalculator';
import { LandingWhyUs } from './LandingWhyUs';
import { LandingHowItWorks } from './LandingHowItWorks';
import { LandingPricing } from './LandingPricing';
import { LandingTrustQuality } from './LandingTrustQuality';
import { LandingFAQ } from './LandingFAQ';
import { LandingFinalCTA } from './LandingFinalCTA';
import { LandingFooter } from './LandingFooter';
import { LandingSearchModal } from './LandingSearchModal';

interface LandingPageViewProps {
  sectors: Sector[];
  formulations: Formulation[];
  guides: TechnicalGuide[];
  user: UserProfile;
  onNavigateTab: (tab: NavigationTab) => void;
  onSelectSector: (sector: Sector) => void;
  onSelectFormulation: (formulation: Formulation) => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({
  sectors,
  formulations,
  guides,
  user,
  onNavigateTab,
  onSelectSector,
  onSelectFormulation
}) => {
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnterApp = (tab: NavigationTab = 'dashboard') => {
    onNavigateTab(tab);
  };

  const handleSectorClick = (sector: Sector) => {
    onSelectSector(sector);
    onNavigateTab('sectors');
  };

  const handleFormulationClick = (formulation: Formulation) => {
    onSelectFormulation(formulation);
    onNavigateTab('formulation-detail');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-600 selection:text-white antialiased">
      
      {/* Landing Sticky Navigation Bar */}
      <LandingHeader
        onEnterApp={handleEnterApp}
        onOpenSearch={() => setSearchModalOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* 1. Hero Section */}
      <LandingHero
        onEnterApp={handleEnterApp}
        onScrollToSection={handleScrollToSection}
        onExploreSectors={() => handleScrollToSection('sectors-section')}
      />

      {/* 2. Immediate Value Proposition (5 Pillars) */}
      <LandingValueProp
        onEnterApp={handleEnterApp}
        onScrollToSection={handleScrollToSection}
      />

      {/* 3. Platform Overview ("Tout votre univers de formulation, au même endroit") */}
      <LandingPlatformOverview
        onEnterApp={handleEnterApp}
      />

      {/* 4. Sector Exploration (40 Agroalimentaire Sectors) */}
      <LandingSectors
        sectors={sectors}
        onSelectSector={handleSectorClick}
        onEnterApp={handleEnterApp}
      />

      {/* 5. Formulations Showcase */}
      <LandingFormulations
        formulations={formulations}
        onSelectFormulation={handleFormulationClick}
        onEnterApp={handleEnterApp}
      />

      {/* 6. Guides & Manufacturing Processes ("Passez de l'idée au procédé") */}
<<<<<<< HEAD
      {/* <LandingGuides
        guides={guides}
        onEnterApp={handleEnterApp}
      /> */}
=======
      <LandingGuides
        guides={guides}
        onEnterApp={handleEnterApp}
      />
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03

      {/* 7. Tools & Calculators Showcase with Interactive Mini Batch Calculator */}
      <LandingToolsCalculator
        onEnterApp={handleEnterApp}
      />

      {/* 8. Why FORMULAPRO® (6 Core Differentiators) */}
      <LandingWhyUs />

      {/* 9. How FORMULAPRO® Works (4 Steps) */}
      <LandingHowItWorks
        onEnterApp={handleEnterApp}
      />

      {/* 10. Subscription Plans Preview (Monthly/Yearly) */}
      <LandingPricing
        onEnterApp={handleEnterApp}
      />

      {/* 11. Professional Trust, Quality Standards & Compliance */}
      <LandingTrustQuality />

      {/* 12. FAQ Section */}
      <LandingFAQ
        onEnterApp={handleEnterApp}
      />

      {/* 13. Final Conversion Banner */}
      <LandingFinalCTA
        onEnterApp={handleEnterApp}
        onScrollToSection={handleScrollToSection}
      />

      {/* 14. Comprehensive Footer */}
      <LandingFooter
        onEnterApp={handleEnterApp}
        onScrollToSection={handleScrollToSection}
      />

      {/* Global Interactive Search Modal */}
      <LandingSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        sectors={sectors}
        formulations={formulations}
        guides={guides}
        onSelectSector={handleSectorClick}
        onSelectFormulation={handleFormulationClick}
        onEnterApp={handleEnterApp}
      />

    </div>
  );
};
