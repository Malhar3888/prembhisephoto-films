import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Calendar, Menu, X, Shield, UserCheck, Sparkles, Film, Image as ImageIcon } from 'lucide-react';
import { ambientAudio } from '../utils/audioEngine';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
  onOpenPortal: () => void;
}

export const Navbar: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenAdmin,
  onOpenPortal
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMusic = () => {
    const active = ambientAudio.toggle();
    setIsPlayingMusic(active);
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'films', label: 'Films' },
    { id: 'stories', label: 'Stories' },
    { id: 'packages', label: 'Packages' },
    { id: 'about', label: 'About Studio' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#053C3C]/85 backdrop-blur-xl border-b border-[#DCC58C]/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)] py-3'
          : 'bg-gradient-to-b from-[#053C3C]/90 via-[#053C3C]/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => setActiveTab('home')}
          className="text-left group flex items-center space-x-3 focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full border border-[#DCC58C]/40 flex items-center justify-center bg-[#0A4A4A]/60 group-hover:border-[#DCC58C] transition-colors shadow-[0_0_15px_rgba(220,197,140,0.15)]">
            <span className="font-cormorant font-bold text-lg text-[#DCC58C]">PB</span>
          </div>
          <div>
            <span className="block font-cormorant text-xl md:text-2xl font-semibold tracking-[0.18em] text-white group-hover:text-[#DCC58C] transition-colors uppercase">
              Prem Bhise
            </span>
            <span className="block font-poppins text-[10px] tracking-[0.35em] text-[#D5E8E7] uppercase font-light -mt-1">
              Photo &amp; Films
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`font-poppins text-xs uppercase tracking-[0.25em] transition-all relative py-1 ${
                  isActive
                    ? 'text-[#DCC58C] font-medium'
                    : 'text-[#D5E8E7]/80 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#DCC58C] shadow-[0_0_8px_#DCC58C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center space-x-4">
          
          {/* Ambient Music Sound Toggle */}
          <button
            onClick={toggleMusic}
            title={isPlayingMusic ? "Mute Ambient Soundtrack" : "Play Soft Ambient Music"}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border transition-all text-xs font-poppins tracking-wider ${
              isPlayingMusic
                ? 'border-[#DCC58C] bg-[#DCC58C]/10 text-[#DCC58C] shadow-[0_0_12px_rgba(220,197,140,0.3)]'
                : 'border-white/15 bg-white/5 text-[#D5E8E7] hover:border-[#DCC58C]/50'
            }`}
          >
            {isPlayingMusic ? (
              <>
                <Volume2 className="w-4 h-4 text-[#DCC58C] animate-pulse" />
                <span className="hidden xl:inline">Soundtrack</span>
                <div className="flex items-end space-x-0.5 h-3 ml-1">
                  <span className="w-0.5 h-2 bg-[#DCC58C] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-0.5 h-3 bg-[#DCC58C] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-0.5 h-1.5 bg-[#DCC58C] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 opacity-70" />
                <span className="hidden xl:inline">Music Off</span>
              </>
            )}
          </button>

          {/* Client Portal Link */}
          <button
            onClick={onOpenPortal}
            title="Client Photo Portal"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-[#D5E8E7] hover:border-[#DCC58C]/50 hover:text-white transition-all text-xs font-poppins tracking-wider"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#4FB8B1]" />
            <span>Portal</span>
          </button>

          {/* Admin Panel Link */}
          <button
            onClick={onOpenAdmin}
            title="Studio Admin Dashboard"
            className="p-1.5 rounded-full border border-white/15 bg-white/5 text-[#D5E8E7] hover:border-[#DCC58C] hover:text-[#DCC58C] transition-all"
          >
            <Shield className="w-4 h-4" />
          </button>

          {/* Booking CTA Button */}
          <button
            onClick={onOpenBooking}
            className="relative group overflow-hidden px-5 py-2 rounded-full border border-[#DCC58C] bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-[0.18em] uppercase shadow-[0_0_20px_rgba(220,197,140,0.3)] hover:shadow-[0_0_28px_rgba(220,197,140,0.5)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Your Story</span>
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={toggleMusic}
            className="p-2 text-[#DCC58C]"
          >
            {isPlayingMusic ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 opacity-60" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-white/10 bg-[#0A4A4A] text-[#DCC58C] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#053C3C]/95 backdrop-blur-2xl border-b border-[#DCC58C]/20 px-6 py-6"
          >
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left font-cormorant text-2xl tracking-widest ${
                    activeTab === item.id ? 'text-[#DCC58C] font-semibold' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </button>
              ))}

              <hr className="border-white/10 my-2" />

              <div className="flex flex-col space-y-3 pt-2">
                <button
                  onClick={() => {
                    onOpenBooking();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins font-semibold text-xs tracking-widest uppercase flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Your Story</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      onOpenPortal();
                      setMobileMenuOpen(false);
                    }}
                    className="py-2.5 rounded-lg border border-white/15 bg-white/5 text-xs text-[#D5E8E7] flex items-center justify-center space-x-1"
                  >
                    <UserCheck className="w-4 h-4 text-[#4FB8B1]" />
                    <span>Client Portal</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenAdmin();
                      setMobileMenuOpen(false);
                    }}
                    className="py-2.5 rounded-lg border border-white/15 bg-white/5 text-xs text-[#D5E8E7] flex items-center justify-center space-x-1"
                  >
                    <Shield className="w-4 h-4 text-[#DCC58C]" />
                    <span>Admin Panel</span>
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
