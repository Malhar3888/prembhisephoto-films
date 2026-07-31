import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, Heart, Share2, Filter, X, MapPin, Camera, Tag, Check } from 'lucide-react';
import { INITIAL_GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem, CategoryType } from '../types';

export const LuxuryGallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories: CategoryType[] = [
    'All',
    'Wedding',
    'Pre Wedding',
    'Couple Shoot',
    'Haldi',
    'Mehendi',
    'Reception',
    'Drone',
    'Golden Hour',
    'Night'
  ];

  const filteredItems = items.filter((item) =>
    selectedCategory === 'All' ? true : item.category === selectedCategory
  );

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((f) => f !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const handleShare = (item: GalleryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="gallery-section" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.25em] uppercase mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Editorial Fine-Art Collection</span>
        </div>
        <h2 className="font-cormorant text-4xl sm:text-6xl font-light tracking-wide uppercase gold-gradient-text mb-4">
          Luxury Photography Gallery
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light tracking-wider leading-relaxed">
          Explore framed memories captured with golden hour natural light, intimate emotion, and timeless regal composition.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-poppins tracking-wider uppercase transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-semibold shadow-[0_0_20px_rgba(220,197,140,0.4)]'
                : 'bg-[#0A4A4A]/60 border border-white/10 text-[#D5E8E7]/80 hover:border-[#DCC58C]/40 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Editorial Grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredItems.map((item, index) => {
          const isFav = favorites.includes(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              onClick={() => setActiveLightboxItem(item)}
              className="relative group rounded-2xl overflow-hidden border border-[#DCC58C]/20 bg-[#0A4A4A] shadow-xl cursor-pointer break-inside-avoid"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#053C3C] via-[#053C3C]/20 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-between p-6" />

                {/* Floating Top Buttons */}
                <div className="absolute top-4 right-4 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <button
                    onClick={(e) => toggleFavorite(item.id, e)}
                    className={`p-2 rounded-full backdrop-blur-md transition-colors ${
                      isFav
                        ? 'bg-[#DCC58C] text-[#053C3C]'
                        : 'bg-black/40 text-white hover:text-[#DCC58C]'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-[#053C3C]' : ''}`} />
                  </button>
                  <button
                    onClick={(e) => handleShare(item, e)}
                    className="p-2 rounded-full bg-black/40 backdrop-blur-md text-white hover:text-[#DCC58C] transition-colors"
                  >
                    {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>

                {/* Hover Details Text */}
                <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-y-1 z-10 pointer-events-none">
                  <span className="font-poppins text-[10px] tracking-[0.25em] text-[#DCC58C] uppercase">
                    {item.category} • {item.location}
                  </span>
                  <h3 className="font-cormorant text-2xl font-light text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-vibes text-lg text-[#DCC58C]">
                    {item.couple}
                  </p>
                </div>

                {/* Expand Icon */}
                <div className="absolute top-4 left-4 p-2 rounded-full bg-black/40 backdrop-blur-md text-[#DCC58C] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative w-full max-w-5xl bg-[#053C3C] border border-[#DCC58C]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#053C3C]/80 border border-[#DCC58C]/40 text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image Column */}
              <div className="flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[300px]">
                <img
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[85vh] w-full object-contain"
                />
              </div>

              {/* Sidebar Info Column */}
              <div className="w-full md:w-80 p-6 sm:p-8 bg-[#0A4A4A] flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
                <div className="space-y-6">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#053C3C] border border-[#DCC58C]/30 text-[#DCC58C] font-poppins text-[10px] uppercase tracking-widest">
                      {activeLightboxItem.category}
                    </span>
                    <h3 className="font-cormorant text-3xl font-light text-white mt-3">
                      {activeLightboxItem.title}
                    </h3>
                    <p className="font-vibes text-2xl text-[#DCC58C] mt-1">
                      {activeLightboxItem.couple}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs font-poppins text-[#D5E8E7]/80">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-[#DCC58C]" />
                      <span>{activeLightboxItem.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Camera className="w-4 h-4 text-[#DCC58C]" />
                      <span>Hasselblad H6D • 100c Medium Format</span>
                    </div>
                  </div>

                  {activeLightboxItem.photographerNote && (
                    <div className="p-4 rounded-xl bg-[#053C3C]/60 border border-[#DCC58C]/20">
                      <span className="block font-poppins text-[10px] uppercase text-[#DCC58C] tracking-widest mb-1">
                        Photographer's Note
                      </span>
                      <p className="font-poppins text-xs text-[#D5E8E7] font-light leading-relaxed">
                        "{activeLightboxItem.photographerNote}"
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeLightboxItem.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-poppins px-2 py-0.5 rounded bg-white/5 text-[#D5E8E7]/70 border border-white/10">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={(e) => toggleFavorite(activeLightboxItem.id, e)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-all text-xs font-poppins ${
                      favorites.includes(activeLightboxItem.id)
                        ? 'border-[#DCC58C] bg-[#DCC58C] text-[#053C3C] font-semibold'
                        : 'border-white/20 text-[#D5E8E7] hover:border-[#DCC58C]'
                    }`}
                  >
                    <Heart className="w-4 h-4" />
                    <span>{favorites.includes(activeLightboxItem.id) ? 'Saved' : 'Save Favorite'}</span>
                  </button>

                  <span className="font-poppins text-xs text-[#D5E8E7]/50">
                    Year: {activeLightboxItem.year}
                  </span>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
