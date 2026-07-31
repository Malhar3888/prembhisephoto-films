import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Star, Crown, Calculator, ArrowRight } from 'lucide-react';
import { PACKAGES } from '../data/mockData';

interface Props {
  onSelectPackage: (packageName: string) => void;
}

export const PackagesSection: React.FC<Props> = ({ onSelectPackage }) => {
  // Custom Estimator State
  const [days, setDays] = useState<number>(3);
  const [hasPhotography, setHasPhotography] = useState<boolean>(true);
  const [hasCinema, setHasCinema] = useState<boolean>(true);
  const [hasDrone, setHasDrone] = useState<boolean>(true);
  const [hasAlbums, setHasAlbums] = useState<boolean>(true);
  const [hasPreWedding, setHasPreWedding] = useState<boolean>(false);

  // Dynamic Calculation
  const baseRate = 180000; // per day
  const cinemaMultiplier = hasCinema ? 1.5 : 1.0;
  const droneAddon = hasDrone ? 45000 : 0;
  const albumAddon = hasAlbums ? 60000 : 0;
  const preWeddingAddon = hasPreWedding ? 95000 : 0;

  const calculatedQuoteINR = Math.round(
    (days * baseRate * (hasPhotography ? 1 : 0.6) * cinemaMultiplier) + droneAddon + albumAddon + preWeddingAddon
  );

  return (
    <section id="packages-section" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white relative">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.25em] uppercase mb-4">
          <Crown className="w-3.5 h-3.5" />
          <span>Curated Collections</span>
        </div>
        <h2 className="font-cormorant text-4xl sm:text-6xl font-light tracking-wide uppercase gold-gradient-text mb-4">
          Photography Collections &amp; Investment
        </h2>
        <p className="font-poppins text-xs sm:text-sm text-[#D5E8E7]/80 font-light tracking-wider leading-relaxed">
          Transparent, all-inclusive luxury pricing crafted for intimate boutique ceremonies to grand multi-day royal palace celebrations.
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {PACKAGES.slice(0, 3).map((pkg) => {
          const isPopular = pkg.popular;
          const isRoyal = pkg.royalTier;

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                isPopular
                  ? 'bg-gradient-to-b from-[#0A4A4A] to-[#053C3C] border-2 border-[#DCC58C] shadow-[0_0_35px_rgba(220,197,140,0.25)] transform lg:-translate-y-3'
                  : isRoyal
                  ? 'bg-[#0A4A4A]/80 border border-[#DCC58C]/40 shadow-2xl'
                  : 'bg-[#0A4A4A]/40 border border-white/10'
              }`}
            >
              {/* Top Badge */}
              {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-[10px] font-bold tracking-widest uppercase shadow-md">
                  Most Preferred Choice
                </div>
              )}
              {isRoyal && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#053C3C] border border-[#DCC58C] text-[#DCC58C] font-poppins text-[10px] font-bold tracking-widest uppercase flex items-center space-x-1">
                  <Crown className="w-3 h-3 text-[#DCC58C]" />
                  <span>Sovereign Tier</span>
                </div>
              )}

              <div>
                <h3 className="font-cormorant text-3xl font-light text-white mb-1">
                  {pkg.name}
                </h3>
                <p className="font-poppins text-xs text-[#D5E8E7]/70 font-light mb-6">
                  {pkg.tagline}
                </p>

                {/* Pricing */}
                <div className="mb-8 p-4 rounded-2xl glass-panel text-center">
                  <span className="block font-cormorant text-4xl font-bold gold-gradient-text">
                    {pkg.priceINR}
                  </span>
                  <span className="font-poppins text-[11px] text-[#D5E8E7]/60">
                    Approx. {pkg.priceUSD} USD
                  </span>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <span className="block font-poppins text-[10px] uppercase text-[#DCC58C] tracking-widest font-semibold">
                    Inclusions:
                  </span>
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs font-poppins text-[#D5E8E7]">
                      <Check className="w-4 h-4 text-[#DCC58C] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Deliverables List */}
                <div className="space-y-2 mb-8 pt-4 border-t border-white/10">
                  <span className="block font-poppins text-[10px] uppercase text-[#DCC58C] tracking-widest font-semibold">
                    Deliverables:
                  </span>
                  {pkg.deliverables.map((del, i) => (
                    <div key={i} className="text-xs font-poppins text-[#D5E8E7]/80 flex items-start space-x-2">
                      <span className="text-[#DCC58C]">•</span>
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectPackage(pkg.name)}
                className={`w-full py-3.5 rounded-full font-poppins text-xs font-semibold tracking-widest uppercase transition-all shadow-md ${
                  isPopular
                    ? 'bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] hover:shadow-[0_0_20px_rgba(220,197,140,0.5)]'
                    : 'bg-[#0A4A4A] border border-[#DCC58C]/40 text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C]'
                }`}
              >
                Select Collection
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Custom Quote Calculator Tool */}
      <div className="p-8 sm:p-12 rounded-3xl glass-panel border border-[#DCC58C]/30 shadow-2xl">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 rounded-full bg-[#0A4A4A] text-[#DCC58C] border border-[#DCC58C]/30">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-cormorant text-2xl sm:text-3xl text-white font-light">
              Bespoke Custom Quote Calculator
            </h3>
            <p className="font-poppins text-xs text-[#D5E8E7]/80 font-light">
              Tailor your photography &amp; film requirements dynamically to calculate an instant estimate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          
          {/* Controls */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Days Slider */}
            <div>
              <div className="flex justify-between text-xs font-poppins mb-2">
                <span className="text-[#DCC58C] font-semibold uppercase tracking-wider">Number of Wedding Event Days:</span>
                <span className="text-white font-bold">{days} Days</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-[#DCC58C] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-poppins text-[#D5E8E7]/50 mt-1">
                <span>1 Day (Boutique)</span>
                <span>3 Days (Standard Royal)</span>
                <span>5 Days (Grand Destination)</span>
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <label className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-poppins transition-colors ${
                hasPhotography ? 'border-[#DCC58C] bg-[#DCC58C]/15 text-white' : 'border-white/10 text-white/60'
              }`}>
                <input
                  type="checkbox"
                  checked={hasPhotography}
                  onChange={(e) => setHasPhotography(e.target.checked)}
                  className="hidden"
                />
                <Check className={`w-4 h-4 ${hasPhotography ? 'text-[#DCC58C]' : 'opacity-0'}`} />
                <span>Fine-Art Photo</span>
              </label>

              <label className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-poppins transition-colors ${
                hasCinema ? 'border-[#DCC58C] bg-[#DCC58C]/15 text-white' : 'border-white/10 text-white/60'
              }`}>
                <input
                  type="checkbox"
                  checked={hasCinema}
                  onChange={(e) => setHasCinema(e.target.checked)}
                  className="hidden"
                />
                <Check className={`w-4 h-4 ${hasCinema ? 'text-[#DCC58C]' : 'opacity-0'}`} />
                <span>4K Anamorphic Cinema</span>
              </label>

              <label className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-poppins transition-colors ${
                hasDrone ? 'border-[#DCC58C] bg-[#DCC58C]/15 text-white' : 'border-white/10 text-white/60'
              }`}>
                <input
                  type="checkbox"
                  checked={hasDrone}
                  onChange={(e) => setHasDrone(e.target.checked)}
                  className="hidden"
                />
                <Check className={`w-4 h-4 ${hasDrone ? 'text-[#DCC58C]' : 'opacity-0'}`} />
                <span>FPV Drone Aerials</span>
              </label>

              <label className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-poppins transition-colors ${
                hasAlbums ? 'border-[#DCC58C] bg-[#DCC58C]/15 text-white' : 'border-white/10 text-white/60'
              }`}>
                <input
                  type="checkbox"
                  checked={hasAlbums}
                  onChange={(e) => setHasAlbums(e.target.checked)}
                  className="hidden"
                />
                <Check className={`w-4 h-4 ${hasAlbums ? 'text-[#DCC58C]' : 'opacity-0'}`} />
                <span>Italian Silk Albums</span>
              </label>

              <label className={`p-3 rounded-xl border flex items-center space-x-2.5 cursor-pointer text-xs font-poppins transition-colors ${
                hasPreWedding ? 'border-[#DCC58C] bg-[#DCC58C]/15 text-white' : 'border-white/10 text-white/60'
              }`}>
                <input
                  type="checkbox"
                  checked={hasPreWedding}
                  onChange={(e) => setHasPreWedding(e.target.checked)}
                  className="hidden"
                />
                <Check className={`w-4 h-4 ${hasPreWedding ? 'text-[#DCC58C]' : 'opacity-0'}`} />
                <span>Pre-Wedding Shoot</span>
              </label>
            </div>

          </div>

          {/* Result Card */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#0A4A4A] border border-[#DCC58C]/40 text-center space-y-4">
            <span className="font-poppins text-xs uppercase text-[#D5E8E7]/80 tracking-widest">
              Estimated Total Investment
            </span>
            <div className="font-cormorant text-4xl sm:text-5xl font-bold gold-gradient-text">
              ₹{calculatedQuoteINR.toLocaleString('en-IN')}
            </div>
            <p className="font-poppins text-[10px] text-[#D5E8E7]/60">
              *Taxes &amp; Crew travel extra for destination locations.
            </p>
            <button
              onClick={() => onSelectPackage(`Custom Package (₹${calculatedQuoteINR.toLocaleString('en-IN')})`)}
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Lock In Date with Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

    </section>
  );
};
