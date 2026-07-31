import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface Props {
  onComplete?: () => void;
}

export const LuxuryLoadingScreen: React.FC<Props> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#053C3C] text-white overflow-hidden"
        >
          {/* Subtle Silk Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-[#1E7C78]/20 blur-[120px] pointer-events-none animate-pulse" />

          {/* Golden Crest / Icon */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center mb-6"
          >
            <div className="w-20 h-20 rounded-full border border-[#DCC58C]/40 flex items-center justify-center bg-[#0A4A4A]/50 backdrop-blur-md shadow-[0_0_30px_rgba(220,197,140,0.15)]">
              <Sparkles className="w-8 h-8 text-[#DCC58C] animate-spin" style={{ animationDuration: '10s' }} />
            </div>
          </motion.div>

          {/* Brand Name */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-cormorant text-3xl md:text-5xl font-light tracking-[0.25em] text-center gold-gradient-text uppercase mb-2"
          >
            Prem Bhise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-poppins text-xs tracking-[0.4em] text-[#D5E8E7] uppercase font-light"
          >
            Photo &amp; Films
          </motion.p>

          {/* Thin Gold Progress Line */}
          <div className="w-48 h-[2px] bg-white/10 rounded-full mt-10 overflow-hidden relative">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-r from-[#1E7C78] via-[#DCC58C] to-[#4FB8B1]"
            />
          </div>

          <p className="font-vibes text-[#DCC58C] text-lg mt-4 opacity-80">
            Every Frame Holds a Forever
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
