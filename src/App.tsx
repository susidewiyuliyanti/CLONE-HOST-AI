import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { StepsSection } from './components/StepsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { CtaFooter } from './components/CtaFooter';
import { AdminLayout } from './components/AdminPanel/AdminLayout';
import { LiveSimulatorModal } from './components/LiveSimulatorModal';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { Toast } from './components/Toast';
import { FloatingDemoBadge } from './components/FloatingDemoBadge';
import { CustomerServiceWidget } from './components/CustomerServiceWidget';

const MainView: React.FC = () => {
  const { isAdminMode } = useApp();

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-blue-100 selection:text-blue-900 font-sans">
      <Toast />
      <LiveSimulatorModal />
      <AuthModal />
      <CheckoutModal />
      {!isAdminMode && <FloatingDemoBadge />}
      {!isAdminMode && <CustomerServiceWidget />}

      {isAdminMode ? (
        <AdminLayout />
      ) : (
        <>
          <AnnouncementBanner />
          <Navbar />
          <main className="flex-1">
            <Hero />
            <StatsBar />
            <StepsSection />
            <FeaturesSection />
            <PricingSection />
            <FaqSection />
          </main>
          <CtaFooter />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainView />
    </AppProvider>
  );
}
