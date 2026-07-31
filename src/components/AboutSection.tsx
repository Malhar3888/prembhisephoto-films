import React from 'react';
import { motion } from 'motion/react';
import { Award, Globe, Camera, Heart, CheckCircle2, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const stats = [
    { label: 'Years of Mastery', value: '12+' },
    { label: 'Royal Weddings Shot', value: '450+' },
    { label: 'International Awards', value: '35+' },
    { label: 'Global Destinations', value: '20+' }
  ];

  const milestones = [
    { year: '2012', title: 'Studio Inception', desc: 'Prem Bhise began crafting wedding visual narratives in Mumbai with a medium-format lens.' },
    { year: '2016', title: 'First Vogue Cover', desc: 'Featured in Vogue Weddings India for an opulent Udaipur palace celebration.' },
    { year: '2019', title: 'Global Cinema Crew', desc: 'Expanded into European destination film crews with anamorphic optics & drone teams.' },
    { year: '2025', title: 'Fearless Photographers Top 10', desc: 'Awarded World Top 10 Luxury Wedding Photographer by Fearless & WPJA.' }
  ];

  return (
    <section id="about-section" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Top Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        
        {/* Left Portrait */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative group rounded-3xl overflow-hidden border-2 border-[#DCC58C]/30 bg-[#0A4A4A] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
                alt="Prem Bhise Master Photographer"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#053C3C] via-transparent to-transparent opacity-80" />

            {/* Floating Glass Label */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-[#DCC58C]/30 text-center">
              <h3 className="font-cormorant text-2xl font-light text-[#DCC58C]">
                Prem Bhise
              </h3>
              <p className="font-poppins text-[10px] tracking-[0.3em] uppercase text-[#D5E8E7]/80">
                Founder &amp; Creative Director
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Studio Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Master Artist</span>
          </div>

          <h2 className="font-cormorant text-4xl sm:text-6xl font-light leading-tight uppercase gold-gradient-text">
            "We Don't Take Photos. We Capture Heirloom Emotions."
          </h2>

          <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/90 font-light leading-relaxed">
            Prem Bhise Photo &amp; Films is an ultra-luxury wedding photography studio dedicated to capturing high-fashion, emotionally profound wedding stories across India, Europe, the Middle East, and worldwide destinations.
          </p>

          <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light leading-relaxed">
            Drawing inspiration from Dior haute couture, French fashion photography, and classic Indian royal heritage, Prem Bhise approaches every wedding not as an event, but as a masterpiece waiting to be filmed.
          </p>

          {/* Key Principles List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-[#DCC58C] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-cormorant text-lg text-white font-medium">Bespoke Discretion</h4>
                <p className="font-poppins text-[11px] text-[#D5E8E7]/70 font-light">Unobtrusive crew operating with diplomatic etiquette for VIP families.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-[#DCC58C] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-cormorant text-lg text-white font-medium">Anamorphic Cinema</h4>
                <p className="font-poppins text-[11px] text-[#D5E8E7]/70 font-light">RED &amp; Hasselblad optics producing true Hollywood color depth.</p>
              </div>
            </div>
          </div>

        </motion.div>

      </div>

      {/* Animated Stats Banner */}
      <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-[#DCC58C]/30 my-20 shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-1"
            >
              <span className="block font-cormorant text-4xl sm:text-6xl font-semibold gold-gradient-text">
                {s.value}
              </span>
              <span className="font-poppins text-xs uppercase tracking-[0.2em] text-[#D5E8E7]/80 font-light">
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Studio Milestone Timeline */}
      <div className="space-y-12 max-w-4xl mx-auto">
        <h3 className="font-cormorant text-3xl sm:text-4xl text-center font-light uppercase gold-gradient-text mb-8">
          Our Journey of Excellence
        </h3>

        <div className="relative border-l-2 border-[#DCC58C]/30 pl-6 sm:pl-8 space-y-10 ml-4 sm:ml-8">
          {milestones.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-4 h-4 rounded-full bg-[#DCC58C] shadow-[0_0_12px_#DCC58C]" />
              
              <span className="px-3 py-1 rounded-md bg-[#0A4A4A] border border-[#DCC58C]/30 font-poppins text-xs text-[#DCC58C] font-semibold tracking-widest">
                {m.year}
              </span>

              <h4 className="font-cormorant text-2xl text-white font-light mt-2">
                {m.title}
              </h4>

              <p className="font-poppins text-xs text-[#D5E8E7]/80 font-light mt-1 max-w-2xl leading-relaxed">
                {m.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
};
