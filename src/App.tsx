import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedWeddings } from './components/FeaturedWeddings';
import { WeddingFilmsSection } from './components/WeddingFilmsSection';
import { LuxuryGallery } from './components/LuxuryGallery';
import { AboutSection } from './components/AboutSection';
import { PackagesSection } from './components/PackagesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSystemModal } from './components/BookingSystemModal';
import { ClientPortal } from './components/ClientPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { LuxuryLoadingScreen } from './components/LuxuryLoadingScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentView, setCurrentView] = useState<'main' | 'portal' | 'admin'>('main');
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);

  const handleSelectPackage = (pkgName: string) => {
    setPreselectedPackage(pkgName);
    setIsBookingOpen(true);
  };

  const handleNavClick = (tab: string) => {
    setCurrentView('main');
    setActiveTab(tab);

    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(`${tab}-section`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#053C3C] text-white font-poppins selection:bg-[#DCC58C] selection:text-[#053C3C] overflow-x-hidden">
      
      {/* Brand Intro Loader */}
      <LuxuryLoadingScreen />

      {/* Main Full Experience */}
      {currentView === 'main' && (
        <>
          <Navbar
            activeTab={activeTab}
            setActiveTab={handleNavClick}
            onOpenBooking={() => {
              setPreselectedPackage(undefined);
              setIsBookingOpen(true);
            }}
            onOpenAdmin={() => setCurrentView('admin')}
            onOpenPortal={() => setCurrentView('portal')}
          />

          <main>
            {/* Hero Section */}
            <Hero
              onBookClick={() => setIsBookingOpen(true)}
              onWatchFilmClick={() => {
                const el = document.getElementById('films-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreClick={() => {
                const el = document.getElementById('stories-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Featured Wedding Stories */}
            <div id="stories-section">
              <FeaturedWeddings onBookClick={() => setIsBookingOpen(true)} />
            </div>

            {/* Wedding Films */}
            <WeddingFilmsSection />

            {/* Gallery */}
            <LuxuryGallery />

            {/* Packages & Pricing Estimator */}
            <PackagesSection onSelectPackage={handleSelectPackage} />

            {/* Studio Story & About */}
            <AboutSection />

            {/* Testimonials & Vogue Praise */}
            <TestimonialsSection />
          </main>

          <Footer
            onNavigate={handleNavClick}
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenPortal={() => setCurrentView('portal')}
            onOpenAdmin={() => setCurrentView('admin')}
          />
        </>
      )}

      {/* Client Portal View */}
      {currentView === 'portal' && (
        <ClientPortal onBackToHome={() => setCurrentView('main')} />
      )}

      {/* Admin Panel View */}
      {currentView === 'admin' && (
        <AdminDashboard onBackToHome={() => setCurrentView('main')} />
      )}

      {/* Booking System Modal */}
      <BookingSystemModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedPackage={preselectedPackage}
      />

    </div>
  );
}
