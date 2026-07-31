import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Award, Instagram, ExternalLink } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export const TestimonialsSection: React.FC = () => {
  const instagramPhotos = [
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Testimonials Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.25em] uppercase mb-4">
          <Award className="w-3.5 h-3.5" />
          <span>Vogue &amp; High-Society Praise</span>
        </div>
        <h2 className="font-cormorant text-4xl sm:text-6xl font-light tracking-wide uppercase gold-gradient-text mb-4">
          Words From Our Royal Couples
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light tracking-wider leading-relaxed">
          Reflections of eternal romance shared by distinguished families and couples across the world.
        </p>
      </div>

      {/* Testimonial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {TESTIMONIALS.map((test, idx) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 rounded-3xl glass-panel border border-[#DCC58C]/20 flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            <Quote className="absolute -top-2 -right-2 w-20 h-20 text-[#DCC58C]/10 pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center space-x-1 text-[#DCC58C]">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#DCC58C]" />
                ))}
              </div>

              <p className="font-vibes text-2xl text-[#DCC58C] leading-relaxed">
                "{test.quote}"
              </p>

              {test.featuredInVogue && (
                <span className="inline-block px-3 py-1 rounded bg-[#0A4A4A] text-[10px] font-poppins text-[#DCC58C] tracking-widest uppercase border border-[#DCC58C]/30">
                  {test.storySnippet}
                </span>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#DCC58C]/40 shrink-0">
                <img
                  src={test.coverImage}
                  alt={test.coupleName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-cormorant text-xl text-white font-medium">
                  {test.coupleName}
                </h4>
                <p className="font-poppins text-[10px] text-[#D5E8E7]/70 uppercase tracking-wider">
                  {test.location}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Instagram Luxury Live Feed */}
      <div className="pt-12 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[#DCC58C]">
              <Instagram className="w-5 h-5" />
              <span className="font-poppins text-xs tracking-[0.3em] uppercase">@PremBhiseFilms</span>
            </div>
            <h3 className="font-cormorant text-3xl font-light text-white mt-1">
              Follow Our Daily Wedding Stories
            </h3>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full border border-[#DCC58C] text-[#DCC58C] font-poppins text-xs tracking-widest uppercase hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors flex items-center space-x-2"
          >
            <span>Follow on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPhotos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-square rounded-2xl overflow-hidden group border border-white/10"
            >
              <img
                src={photo}
                alt="Instagram post"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#053C3C]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-6 h-6 text-[#DCC58C]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
};
