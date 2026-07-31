import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Calendar, Clock, Camera, Users, ArrowRight, X, Play } from 'lucide-react';
import { WEDDING_STORIES } from '../data/mockData';
import { WeddingStory } from '../types';

interface Props {
  onBookClick: () => void;
}

export const FeaturedWeddings: React.FC<Props> = ({ onBookClick }) => {
  const [selectedStory, setSelectedStory] = useState<WeddingStory | null>(null);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.25em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Vogue &amp; Dior Inspired</span>
        </div>
        <h2 className="font-cormorant text-4xl sm:text-6xl font-light tracking-wide uppercase gold-gradient-text mb-4">
          Featured Wedding Stories
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light tracking-wider leading-relaxed">
          Every celebration is curated like an exclusive coffee-table book — immortalizing heritage, family emotion, and high-fashion romance.
        </p>
      </div>

      {/* Stories Grid */}
      <div className="space-y-24">
        {WEDDING_STORIES.map((story, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Image Side */}
              <div className={`lg:col-span-7 relative ${isEven ? '' : 'lg:order-2'}`}>
                <div className="relative group overflow-hidden rounded-2xl border border-[#DCC58C]/20 bg-[#0A4A4A] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={story.coverImage}
                      alt={story.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#053C3C] via-transparent to-transparent opacity-70" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-[#053C3C]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#DCC58C]/30 text-[11px] font-poppins text-[#DCC58C] tracking-wider flex items-center space-x-1.5">
                    <MapPin className="w-3 h-3" />
                    <span>{story.location}</span>
                  </div>

                  {/* Layered Accent Thumbnail */}
                  <div className="absolute bottom-4 right-4 hidden sm:block w-32 h-24 rounded-lg overflow-hidden border-2 border-[#DCC58C]/40 shadow-xl transform rotate-3 hover:rotate-0 transition-transform">
                    <img
                      src={story.galleryImages[1] || story.coverImage}
                      alt="Detail"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Text Side */}
              <div className={`lg:col-span-5 space-y-6 ${isEven ? '' : 'lg:order-1'}`}>
                <div className="space-y-2">
                  <span className="font-poppins text-xs tracking-[0.3em] text-[#DCC58C] uppercase font-light">
                    {story.venue}
                  </span>
                  <h3 className="font-cormorant text-3xl sm:text-5xl font-light text-white leading-tight">
                    {story.coupleName}
                  </h3>
                </div>

                <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light leading-relaxed">
                  {story.description}
                </p>

                {/* Quote Card */}
                <div className="p-4 rounded-xl glass-panel border-l-2 border-[#DCC58C] my-4">
                  <p className="font-vibes text-xl text-[#DCC58C]">
                    {story.storyQuote}
                  </p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 text-center">
                  <div>
                    <span className="block font-cormorant text-2xl text-[#DCC58C] font-semibold">
                      {story.stats.photosTaken}+
                    </span>
                    <span className="font-poppins text-[10px] uppercase text-[#D5E8E7]/60 tracking-wider">
                      Delivered
                    </span>
                  </div>
                  <div>
                    <span className="block font-cormorant text-2xl text-[#DCC58C] font-semibold">
                      {story.stats.guestCount}
                    </span>
                    <span className="font-poppins text-[10px] uppercase text-[#D5E8E7]/60 tracking-wider">
                      Guests
                    </span>
                  </div>
                  <div>
                    <span className="block font-cormorant text-2xl text-[#DCC58C] font-semibold">
                      {story.stats.hoursCaptured}h
                    </span>
                    <span className="font-poppins text-[10px] uppercase text-[#D5E8E7]/60 tracking-wider">
                      Coverage
                    </span>
                  </div>
                </div>

                {/* Read Story Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="inline-flex items-center space-x-3 px-6 py-3 rounded-full border border-[#DCC58C] bg-[#0A4A4A]/50 text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C] font-poppins text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Story Detail Reader Modal */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#053C3C] border border-[#DCC58C]/30 rounded-2xl overflow-hidden my-8 shadow-2xl text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#053C3C]/80 border border-[#DCC58C]/40 text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Cover Banner */}
              <div className="relative h-72 sm:h-96 w-full overflow-hidden">
                <img
                  src={selectedStory.coverImage}
                  alt={selectedStory.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#053C3C] via-[#053C3C]/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-poppins text-xs tracking-[0.3em] text-[#DCC58C] uppercase">
                    {selectedStory.venue} • {selectedStory.date}
                  </span>
                  <h2 className="font-cormorant text-3xl sm:text-5xl font-light text-white mt-1">
                    {selectedStory.coupleName}
                  </h2>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-10 space-y-8">
                
                <p className="font-poppins text-sm sm:text-base text-[#D5E8E7] leading-relaxed font-light">
                  {selectedStory.description}
                </p>

                {/* Quote */}
                <blockquote className="p-6 rounded-2xl glass-panel border-l-4 border-[#DCC58C] text-center italic">
                  <p className="font-vibes text-2xl sm:text-3xl text-[#DCC58C] mb-2">
                    {selectedStory.storyQuote}
                  </p>
                  <span className="font-poppins text-xs tracking-widest text-[#D5E8E7]/70 uppercase">
                    — {selectedStory.coupleName}
                  </span>
                </blockquote>

                {/* Story Image Gallery Grid */}
                <div className="space-y-3">
                  <h3 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                    Wedding Album Preview
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedStory.galleryImages.map((img, i) => (
                      <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={img}
                          alt="Album page"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Modal CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/10 gap-4">
                  <div>
                    <span className="block font-cormorant text-lg text-white">
                      Planning a similar celebration?
                    </span>
                    <span className="font-poppins text-xs text-[#D5E8E7]/70 font-light">
                      Reserve your dates for upcoming wedding seasons.
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedStory(null);
                      onBookClick();
                    }}
                    className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase shadow-lg hover:shadow-xl"
                  >
                    Inquire For Your Date
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
