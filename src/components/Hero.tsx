import React from 'react';
import { motion } from 'motion/react';
import { Play, Calendar, ChevronDown, Sparkles, Award } from 'lucide-react';

interface Props {
  onBookClick: () => void;
  onWatchFilmClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<Props> = ({
  onBookClick,
  onWatchFilmClick,
  onExploreClick
}) => {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#053C3C]">
      
      {/* Background Image with Slow Zoom Animation */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 15, ease: "easeOut", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=90')`
        }}
      />

      {/* Dark Emerald & Silk Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#053C3C] via-[#053C3C]/70 to-[#053C3C]/50" />
      <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(8,60,60,0.4)_0%,rgba(5,60,60,0.95)_100%)]" />

      {/* Subtle Floating Light Particles Effect */}
      <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#DCC58C]/30 blur-[2px] animate-float"
            style={{
              top: `${(i * 17) % 90}%`,
              left: `${(i * 23) % 95}%`,
              width: `${(i % 4) * 3 + 3}px`,
              height: `${(i % 4) * 3 + 3}px`,
              animationDuration: `${4 + (i % 5) * 2}s`,
              animationDelay: `${i * 0.4}s`
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center flex flex-col items-center justify-center pt-16">
        
        {/* Top Award Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0A4A4A]/60 backdrop-blur-md border border-[#DCC58C]/30 text-[#DCC58C] text-xs font-poppins tracking-[0.25em] uppercase mb-8 shadow-[0_0_20px_rgba(220,197,140,0.15)]"
        >
          <Award className="w-3.5 h-3.5 text-[#DCC58C]" />
          <span>Vogue Wedding Stories • World Top 10 Photographer</span>
        </motion.div>

        {/* Main Logo Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-4"
        >
          <h1 className="font-cormorant text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.15em] text-white uppercase gold-gradient-text drop-shadow-2xl leading-none">
            Prem Bhise
          </h1>
          <div className="flex items-center justify-center space-x-4 mt-2">
            <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#DCC58C]" />
            <span className="font-poppins text-xs sm:text-sm md:text-base tracking-[0.4em] sm:tracking-[0.5em] text-[#D5E8E7] uppercase font-light">
              Photo &amp; Films
            </span>
            <span className="w-12 sm:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#DCC58C]" />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-vibes text-3xl sm:text-4xl md:text-5xl text-[#DCC58C] my-6 font-normal tracking-wide drop-shadow-md"
        >
          "Every Frame Holds a Forever."
        </motion.p>

        {/* Sub-description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 max-w-2xl font-light leading-relaxed tracking-wider mb-10"
        >
          Capturing royal Indian &amp; global destination weddings with the drama of high-fashion editorial cinema and the warmth of everlasting emotion.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md"
        >
          {/* Book Your Story Button */}
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#DCC58C] via-[#EAD8A6] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(220,197,140,0.35)] hover:shadow-[0_0_40px_rgba(220,197,140,0.6)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Story</span>
          </button>

          {/* Watch Wedding Film Button */}
          <button
            onClick={onWatchFilmClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-[#DCC58C]/50 bg-[#0A4A4A]/40 backdrop-blur-md text-white font-poppins text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#DCC58C]/15 hover:border-[#DCC58C] transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,0,0,0.2)]"
          >
            <Play className="w-4 h-4 text-[#DCC58C] fill-[#DCC58C]" />
            <span>Watch Wedding Film</span>
          </button>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator */}
      <motion.button
        onClick={onExploreClick}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.4, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-8 z-20 flex flex-col items-center text-[#D5E8E7]/70 hover:text-[#DCC58C] transition-colors cursor-pointer"
      >
        <span className="font-poppins text-[10px] tracking-[0.3em] uppercase mb-1 font-light">
          Scroll to Explore
        </span>
        <ChevronDown className="w-5 h-5 text-[#DCC58C]" />
      </motion.button>

    </section>
  );
};
