import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Instagram, Youtube, Facebook, MessageSquare, Heart, ArrowUp, Shield } from 'lucide-react';

interface Props {
  onNavigate: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenPortal: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<Props> = ({
  onNavigate,
  onOpenBooking,
  onOpenPortal,
  onOpenAdmin
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#032828] text-white border-t border-[#DCC58C]/20 pt-20 pb-12 relative overflow-hidden">
      
      {/* Background Silk Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#1E7C78]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Brand Statement */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="font-cormorant text-4xl sm:text-6xl font-light uppercase gold-gradient-text tracking-widest">
            Prem Bhise Photo &amp; Films
          </h2>
          <p className="font-vibes text-3xl text-[#DCC58C]">
            "Every Frame Holds a Forever."
          </p>
          <p className="font-poppins text-xs text-[#D5E8E7]/70 font-light max-w-xl mx-auto leading-relaxed">
            World-class luxury Indian &amp; international destination wedding photography &amp; cinema. Capturing royal memories in Udaipur, Jaipur, Florence, Lake Como, Dubai &amp; worldwide.
          </p>
        </div>

        {/* Links & Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16 pb-12 border-b border-white/10">
          
          {/* Column 1: Studios */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-xl text-[#DCC58C] font-semibold uppercase tracking-wider">
              Studio Locations
            </h4>
            <div className="space-y-3 font-poppins text-xs text-[#D5E8E7]/80 font-light">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#DCC58C] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-white">Mumbai BKC Studio</span>
                  <span>Level 8, Maker Maxity, BKC, Mumbai 400051</span>
                </div>
              </div>
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#DCC58C] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-white">Udaipur Heritage Lounge</span>
                  <span>Lake Palace Road, Pichola, Udaipur 313001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-xl text-[#DCC58C] font-semibold uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 font-poppins text-xs text-[#D5E8E7]/80">
              {['Home', 'Gallery', 'Films', 'Stories', 'Packages', 'About Studio'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => onNavigate(link.toLowerCase().replace(' studio', ''))}
                    className="hover:text-[#DCC58C] transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-xl text-[#DCC58C] font-semibold uppercase tracking-wider">
              Direct Inquiries
            </h4>
            <div className="space-y-3 font-poppins text-xs text-[#D5E8E7]/80 font-light">
              <a href="tel:+919820012345" className="flex items-center space-x-2.5 hover:text-[#DCC58C] transition-colors">
                <Phone className="w-4 h-4 text-[#DCC58C]" />
                <span>+91 98200 12345</span>
              </a>
              <a href="mailto:contact@prembhise.com" className="flex items-center space-x-2.5 hover:text-[#DCC58C] transition-colors">
                <Mail className="w-4 h-4 text-[#DCC58C]" />
                <span>contact@prembhise.com</span>
              </a>
              <button
                onClick={onOpenBooking}
                className="mt-2 px-4 py-2 rounded-full border border-[#DCC58C] text-[#DCC58C] font-poppins text-[11px] tracking-widest uppercase hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
              >
                Inquire For Dates
              </button>
            </div>
          </div>

          {/* Column 4: Client Vault & Admin */}
          <div className="space-y-4">
            <h4 className="font-cormorant text-xl text-[#DCC58C] font-semibold uppercase tracking-wider">
              Client &amp; Admin Access
            </h4>
            <div className="space-y-2.5">
              <button
                onClick={onOpenPortal}
                className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 text-xs font-poppins text-[#D5E8E7] hover:border-[#DCC58C] hover:text-white transition-all text-left flex items-center justify-between"
              >
                <span>Client Photo Portal</span>
                <span className="text-[#4FB8B1]">→</span>
              </button>

              <button
                onClick={onOpenAdmin}
                className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 text-xs font-poppins text-[#D5E8E7] hover:border-[#DCC58C] hover:text-[#DCC58C] transition-all text-left flex items-center justify-between"
              >
                <div className="flex items-center space-x-2">
                  <Shield className="w-3.5 h-3.5 text-[#DCC58C]" />
                  <span>Admin Studio Dashboard</span>
                </div>
                <span>→</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-poppins text-[#D5E8E7]/60 gap-4">
          <p>© 2025 Prem Bhise Photo &amp; Films. All Rights Reserved. Crafted with Vogue Elegance.</p>

          <div className="flex items-center space-x-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:text-[#DCC58C] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:text-[#DCC58C] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:text-[#DCC58C] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <button onClick={scrollToTop} className="p-2 rounded-full bg-[#0A4A4A] text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors">
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Floating WhatsApp Quick Connect Button */}
      <a
        href="https://wa.me/919820012345?text=Hello%20Prem%20Bhise%20Team%2C%20I%20would%20like%20to%20inquire%20about%20wedding%20photography%20and%20films."
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-emerald-600 text-white shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform duration-300 flex items-center justify-center border-2 border-white/20"
      >
        <MessageSquare className="w-6 h-6" />
      </a>

    </footer>
  );
};
