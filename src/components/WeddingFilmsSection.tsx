import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Film, Eye, Clock, MapPin, X, Sparkles, Volume2, Maximize2 } from 'lucide-react';
import { WEDDING_FILMS } from '../data/mockData';
import { WeddingFilm } from '../types';

export const WeddingFilmsSection: React.FC = () => {
  const [selectedFilm, setSelectedFilm] = useState<WeddingFilm | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredFilmId, setHoveredFilmId] = useState<string | null>(null);

  const categories = ['All', 'Full Film', 'Teaser', 'Highlights', 'Drone'];

  const filteredFilms = WEDDING_FILMS.filter((film) =>
    activeCategory === 'All' ? true : film.category === activeCategory
  );

  return (
    <section id="films-section" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.2em] uppercase mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>4K Cinema &amp; Anamorphic Color</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-6xl font-light tracking-wide uppercase gold-gradient-text">
            Cinematic Wedding Films
          </h2>
          <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light tracking-wider mt-2 max-w-xl">
            Netflix-grade color grading, original sound design, and emotional storytelling captured on RED Monstro &amp; Hasselblad optics.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-poppins tracking-wider uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-[#DCC58C] text-[#053C3C] font-semibold shadow-[0_0_15px_rgba(220,197,140,0.4)]'
                  : 'bg-[#0A4A4A]/60 border border-white/10 text-[#D5E8E7]/80 hover:border-[#DCC58C]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Netflix Banner (First Film) */}
      {WEDDING_FILMS[0] && activeCategory === 'All' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative w-full rounded-3xl overflow-hidden border border-[#DCC58C]/30 bg-[#0A4A4A] shadow-[0_25px_60px_rgba(0,0,0,0.6)] mb-12 group"
        >
          <div className="relative aspect-[21/9] min-h-[360px] w-full overflow-hidden">
            <img
              src={WEDDING_FILMS[0].posterUrl}
              alt={WEDDING_FILMS[0].title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#053C3C] via-[#053C3C]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#053C3C] via-transparent to-transparent" />

            {/* Content on Featured Film Banner */}
            <div className="absolute bottom-6 left-6 sm:bottom-12 sm:left-12 max-w-xl space-y-4">
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 rounded bg-[#DCC58C] text-[#053C3C] font-poppins text-[10px] font-bold tracking-widest uppercase">
                  Featured Masterpiece
                </span>
                <span className="text-xs font-poppins text-[#D5E8E7]/80 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#DCC58C]" />
                  <span>{WEDDING_FILMS[0].duration}</span>
                </span>
                <span className="text-xs font-poppins text-[#D5E8E7]/80 flex items-center space-x-1">
                  <Eye className="w-3.5 h-3.5 text-[#DCC58C]" />
                  <span>{WEDDING_FILMS[0].views} Views</span>
                </span>
              </div>

              <h3 className="font-cormorant text-3xl sm:text-5xl font-light text-white leading-tight">
                {WEDDING_FILMS[0].title}
              </h3>

              <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/90 font-light line-clamp-2">
                {WEDDING_FILMS[0].description}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedFilm(WEDDING_FILMS[0])}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase flex items-center space-x-2 shadow-[0_0_25px_rgba(220,197,140,0.4)] hover:scale-105 transition-transform"
                >
                  <Play className="w-4 h-4 fill-[#053C3C]" />
                  <span>Play 4K Trailer</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Netflix Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFilms.map((film) => (
          <motion.div
            key={film.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onMouseEnter={() => setHoveredFilmId(film.id)}
            onMouseLeave={() => setHoveredFilmId(null)}
            className="relative rounded-2xl overflow-hidden bg-[#0A4A4A] border border-[#DCC58C]/20 shadow-xl group cursor-pointer flex flex-col justify-between"
            onClick={() => setSelectedFilm(film)}
          >
            {/* Thumbnail Poster */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={film.posterUrl}
                alt={film.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A4A4A] via-transparent to-black/30" />

              {/* Category Pill */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#053C3C]/80 backdrop-blur-md border border-[#DCC58C]/30 text-[10px] font-poppins text-[#DCC58C] uppercase tracking-widest">
                {film.category}
              </div>

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-[#DCC58C]/90 backdrop-blur-md text-[#053C3C] flex items-center justify-center shadow-[0_0_25px_rgba(220,197,140,0.6)] group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-[#053C3C] ml-1" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/70 text-[10px] font-poppins text-white/90">
                {film.duration}
              </div>
            </div>

            {/* Card Content */}
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-poppins text-[#DCC58C]">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{film.location}</span>
                </span>
                <span>{film.views} views</span>
              </div>

              <h4 className="font-cormorant text-2xl font-light text-white group-hover:text-[#DCC58C] transition-colors leading-snug">
                {film.title}
              </h4>

              <p className="font-poppins text-xs text-[#D5E8E7]/70 font-light line-clamp-2">
                {film.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen 4K Video Player Modal */}
      <AnimatePresence>
        {selectedFilm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/95 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-5xl bg-[#053C3C] border border-[#DCC58C]/30 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between p-4 px-6 bg-[#0A4A4A] border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-0.5 rounded bg-[#DCC58C] text-[#053C3C] font-poppins text-[10px] font-bold uppercase tracking-widest">
                    4K Anamorphic
                  </span>
                  <h3 className="font-cormorant text-xl text-white font-light truncate max-w-md">
                    {selectedFilm.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedFilm(null)}
                  className="p-2 rounded-full bg-white/10 text-white hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Video Player Container */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`${selectedFilm.videoUrl}?autoplay=1&mute=0`}
                  title={selectedFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Player Info Footer */}
              <div className="p-6 bg-[#053C3C] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-3 text-xs font-poppins text-[#DCC58C] mb-1">
                    <span>{selectedFilm.location}</span>
                    <span>•</span>
                    <span>{selectedFilm.releaseYear}</span>
                    <span>•</span>
                    <span>{selectedFilm.category}</span>
                  </div>
                  <p className="font-poppins text-xs text-[#D5E8E7]/80 font-light max-w-xl">
                    {selectedFilm.description}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedFilm(null);
                    const bookingEl = document.getElementById('booking-section');
                    if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#DCC58C] text-[#053C3C] font-poppins text-xs font-semibold tracking-wider uppercase"
                >
                  Book Film Crew
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
