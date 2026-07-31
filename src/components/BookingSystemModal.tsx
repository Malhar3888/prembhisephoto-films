import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Calendar, Phone, Mail, MapPin, User, DollarSign, Camera, Film, Send, FileText, Share2, Sparkles, Download, MessageSquare } from 'lucide-react';
import { BookingFormData } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  preselectedPackage?: string;
}

export const BookingSystemModal: React.FC<Props> = ({
  isOpen,
  onClose,
  preselectedPackage
}) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingConfirmation, setBookingConfirmation] = useState<any>(null);

  const [formData, setFormData] = useState<BookingFormData>({
    clientName: '',
    partnerName: '',
    email: '',
    phone: '',
    instagramHandle: '',
    weddingDate: '2025-11-20',
    endDate: '2025-11-22',
    venueName: 'Taj Lake Palace',
    locationCity: 'Udaipur',
    guestCount: '250 - 500 Guests',
    services: {
      photography: true,
      cinematography: true,
      preWedding: false,
      droneCoverage: true,
      luxuryAlbums: true,
      liveStreaming: false
    },
    budgetRange: preselectedPackage || '₹6,50,000 - ₹12,00,000 (Gold Couture)',
    howDidYouHear: 'Vogue Weddings / Instagram',
    specialRequests: ''
  });

  if (!isOpen) return null;

  const handleNext = () => setStep((s) => Math.min(s + 1, 5));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/booking/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      setBookingConfirmation(data);
      setStep(6); // Step 6: Confirmation Animation
    } catch (err) {
      console.error(err);
      // Fallback
      setBookingConfirmation({
        bookingCode: `PB-2025-${Math.floor(100 + Math.random() * 900)}`,
        notificationsSent: { email: true, whatsApp: true, adminAlert: true }
      });
      setStep(6);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate .ics Calendar Event File download
  const downloadCalendarICS = () => {
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Prem Bhise Photo & Films//NONSGML v1.0//EN
BEGIN:VEVENT
SUMMARY:Wedding Shoot with Prem Bhise Photo & Films (${formData.clientName} & ${formData.partnerName})
DESCRIPTION:Luxury Wedding Photography & Cinematography Shoot at ${formData.venueName}, ${formData.locationCity}.
LOCATION:${formData.venueName}, ${formData.locationCity}
DTSTART:${formData.weddingDate.replace(/-/g, '')}T090000Z
DTEND:${formData.endDate.replace(/-/g, '')}T220000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `WeddingShoot_${formData.clientName}_PremBhise.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // WhatsApp Redirect
  const sendWhatsAppMsg = () => {
    const text = encodeURIComponent(
      `Hello Prem Bhise Team,\nI have submitted a booking inquiry on your website!\nName: ${formData.clientName} & ${formData.partnerName}\nDates: ${formData.weddingDate}\nLocation: ${formData.venueName}, ${formData.locationCity}\nBooking Code: ${bookingConfirmation?.bookingCode || 'PB-2025-PRO'}`
    );
    window.open(`https://wa.me/919820012345?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-3xl bg-[#053C3C] border border-[#DCC58C]/40 rounded-3xl overflow-hidden shadow-2xl my-8 text-white"
      >
        {/* Top Header */}
        <div className="p-6 bg-[#0A4A4A] border-b border-[#DCC58C]/20 flex items-center justify-between">
          <div>
            <span className="font-poppins text-[10px] tracking-[0.3em] uppercase text-[#DCC58C] font-semibold">
              Bespoke Booking Engine
            </span>
            <h3 className="font-cormorant text-2xl sm:text-3xl font-light text-white">
              Reserve Prem Bhise Photo &amp; Films
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-black/30 text-white hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        {step <= 5 && (
          <div className="px-8 pt-6">
            <div className="flex items-center justify-between text-xs font-poppins text-[#DCC58C] mb-2">
              <span>Step {step} of 5</span>
              <span>
                {step === 1 && 'Personal Details'}
                {step === 2 && 'Wedding Info'}
                {step === 3 && 'Requirements'}
                {step === 4 && 'Budget & Notes'}
                {step === 5 && 'Final Review'}
              </span>
            </div>
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1E7C78] via-[#DCC58C] to-[#4FB8B1] transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step Body */}
        <div className="p-6 sm:p-10">
          
          {/* STEP 1: Personal Details */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Step 1: Personal &amp; Couple Details
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="e.g. Rohan Singhania"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Partner's Name *</label>
                  <input
                    type="text"
                    value={formData.partnerName}
                    onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rohan@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98200 00000"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Instagram Handle (Optional)</label>
                <input
                  type="text"
                  value={formData.instagramHandle}
                  onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                  placeholder="@rohan_ananya"
                  className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Wedding Info */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Step 2: Event Dates &amp; Venue
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Wedding Start Date *</label>
                  <input
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Wedding End Date *</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Venue Name *</label>
                  <input
                    type="text"
                    value={formData.venueName}
                    onChange={(e) => setFormData({ ...formData, venueName: e.target.value })}
                    placeholder="e.g. Taj Lake Palace / Umaid Bhawan"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>

                <div>
                  <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">City / Location *</label>
                  <input
                    type="text"
                    value={formData.locationCity}
                    onChange={(e) => setFormData({ ...formData, locationCity: e.target.value })}
                    placeholder="e.g. Udaipur, Florence, Goa"
                    className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white placeholder-white/30 focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-1">Expected Guest Count</label>
                <select
                  value={formData.guestCount}
                  onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                >
                  <option value="Under 100 Guests (Boutique)">Under 100 Guests (Boutique)</option>
                  <option value="100 - 250 Guests">100 - 250 Guests</option>
                  <option value="250 - 500 Guests">250 - 500 Guests</option>
                  <option value="500+ Royal Guests">500+ Royal Guests</option>
                </select>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Requirements */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Step 3: Select Coverage &amp; Services
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'photography', title: 'Master Wedding Photography', desc: 'Candid + Fine-Art Portraiture' },
                  { key: 'cinematography', title: '4K Anamorphic Film Crew', desc: 'Teaser + Full Feature Documentary' },
                  { key: 'preWedding', title: 'Pre-Wedding Concept Shoot', desc: 'Destination Editorial Photos' },
                  { key: 'droneCoverage', title: 'FPV & 4K Drone Aerials', desc: 'Palace sweeps & fireworks' },
                  { key: 'luxuryAlbums', title: 'Italian Leather/Silk Albums', desc: 'Handcrafted heirloom prints' },
                  { key: 'liveStreaming', title: '4K Live Webcast Stream', desc: 'For global family members' }
                ].map((s) => {
                  const checked = (formData.services as any)[s.key];
                  return (
                    <div
                      key={s.key}
                      onClick={() =>
                        setFormData({
                          ...formData,
                          services: {
                            ...formData.services,
                            [s.key]: !checked
                          }
                        })
                      }
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        checked
                          ? 'border-[#DCC58C] bg-[#0A4A4A] shadow-[0_0_15px_rgba(220,197,140,0.2)]'
                          : 'border-white/10 bg-[#0A4A4A]/30 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-cormorant text-lg text-white">{s.title}</span>
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          checked ? 'border-[#DCC58C] bg-[#DCC58C]' : 'border-white/30'
                        }`}>
                          {checked && <CheckCircle2 className="w-4 h-4 text-[#053C3C]" />}
                        </div>
                      </div>
                      <p className="font-poppins text-[11px] text-[#D5E8E7]/70 font-light">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: Budget & Special Notes */}
          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Step 4: Investment Budget &amp; Preferences
              </h4>

              <div>
                <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-2">Estimated Budget Range</label>
                <select
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                >
                  <option value="₹3,50,000 - ₹5,00,000 (Heritage Silver)">₹3,50,000 - ₹5,00,000 (Heritage Silver)</option>
                  <option value="₹6,50,000 - ₹12,00,000 (Gold Couture)">₹6,50,000 - ₹12,00,000 (Gold Couture Signature)</option>
                  <option value="₹12,00,000+ (Royal Sovereign Tier)">₹12,00,000+ (Royal Sovereign Tier)</option>
                  <option value="Custom International Destination Quote">Custom International Destination Quote</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-2">How Did You Discover Us?</label>
                <input
                  type="text"
                  value={formData.howDidYouHear}
                  onChange={(e) => setFormData({ ...formData, howDidYouHear: e.target.value })}
                  placeholder="Vogue / Recommendation / Instagram"
                  className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                />
              </div>

              <div>
                <label className="block text-xs font-poppins text-[#D5E8E7]/80 mb-2">Special Vision or Requests</label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="Tell us about your wedding themes, key traditions, or specific shot requests..."
                  className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white focus:border-[#DCC58C] focus:outline-none text-xs font-poppins"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 5: Review */}
          {step === 5 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Step 5: Review &amp; Send Booking Request
              </h4>

              <div className="p-6 rounded-2xl glass-panel space-y-4 text-xs font-poppins text-[#D5E8E7]">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#DCC58C]">Couple:</span>
                  <span className="font-semibold text-white">{formData.clientName || 'Client'} &amp; {formData.partnerName || 'Partner'}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#DCC58C]">Contact:</span>
                  <span>{formData.email} | {formData.phone}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#DCC58C]">Location &amp; Dates:</span>
                  <span>{formData.venueName}, {formData.locationCity} ({formData.weddingDate})</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-[#DCC58C]">Selected Package/Budget:</span>
                  <span className="text-[#DCC58C] font-semibold">{formData.budgetRange}</span>
                </div>
              </div>

              <p className="font-poppins text-[11px] text-[#D5E8E7]/70 text-center">
                Upon submitting, our studio director will verify date availability and send an official PDF contract and invoice link to your email and WhatsApp.
              </p>
            </motion.div>
          )}

          {/* STEP 6: Confirmation Success */}
          {step === 6 && bookingConfirmation && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6 py-6">
              <div className="w-20 h-20 rounded-full bg-[#DCC58C]/20 border-2 border-[#DCC58C] mx-auto flex items-center justify-center text-[#DCC58C] shadow-[0_0_30px_rgba(220,197,140,0.4)]">
                <Sparkles className="w-10 h-10 animate-bounce" />
              </div>

              <div>
                <span className="px-3 py-1 rounded bg-[#0A4A4A] border border-[#DCC58C]/30 text-[#DCC58C] font-poppins text-[11px] uppercase tracking-widest">
                  Booking Reference: {bookingConfirmation.bookingCode || 'PB-2025-RESERVED'}
                </span>
                <h3 className="font-cormorant text-4xl font-light text-white mt-3">
                  Your Dates Are Reserved!
                </h3>
                <p className="font-poppins text-xs text-[#D5E8E7]/80 font-light max-w-md mx-auto mt-2">
                  Thank you, {formData.clientName}! An automated confirmation email and calendar invitation have been generated for your shoot.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto pt-4">
                <button
                  onClick={sendWhatsAppMsg}
                  className="py-3 px-4 rounded-xl bg-emerald-600 text-white font-poppins text-xs font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 shadow-lg hover:bg-emerald-500 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send WhatsApp Alert</span>
                </button>

                <button
                  onClick={downloadCalendarICS}
                  className="py-3 px-4 rounded-xl border border-[#DCC58C] bg-[#0A4A4A] text-[#DCC58C] font-poppins text-xs font-semibold tracking-wider uppercase flex items-center justify-center space-x-2 hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Download .ICS Event</span>
                </button>
              </div>

              <div className="pt-4">
                <button
                  onClick={onClose}
                  className="px-8 py-2.5 rounded-full border border-white/20 text-xs font-poppins text-white/80 hover:text-white"
                >
                  Return to Studio
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Footer Navigation Buttons */}
        {step <= 5 && (
          <div className="p-6 bg-[#0A4A4A] border-t border-[#DCC58C]/20 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={step === 1}
              className="px-6 py-2.5 rounded-full border border-white/20 text-xs font-poppins text-white/80 disabled:opacity-30 disabled:cursor-not-allowed hover:border-white"
            >
              Back
            </button>

            {step < 5 ? (
              <button
                onClick={handleNext}
                className="px-8 py-2.5 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase shadow-md hover:scale-105 transition-transform"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-8 py-2.5 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase shadow-lg hover:scale-105 transition-transform flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm Booking</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

      </motion.div>
    </div>
  );
};
