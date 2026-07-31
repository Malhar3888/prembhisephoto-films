import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Image as ImageIcon, Film, Calendar, Inbox, Settings, Users, DollarSign, Upload, Sparkles, Check, Trash2, Edit3, Plus, ArrowLeft, Shield, FileText, Download, CheckCircle2, RefreshCw } from 'lucide-react';
import { INITIAL_GALLERY_ITEMS, WEDDING_FILMS, INITIAL_BOOKINGS, INITIAL_INQUIRIES } from '../data/mockData';
import { GalleryItem, WeddingFilm, BookingRecord, InquiryRecord } from '../types';

interface Props {
  onBackToHome: () => void;
}

export const AdminDashboard: React.FC<Props> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'gallery' | 'films' | 'bookings' | 'inquiries' | 'settings'>('dashboard');

  // State Management
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(INITIAL_GALLERY_ITEMS);
  const [films, setFilms] = useState<WeddingFilm[]>(WEDDING_FILMS);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(INITIAL_INQUIRIES);

  // New Photo Upload Form State
  const [newPhotoTitle, setNewPhotoTitle] = useState('');
  const [newPhotoCouple, setNewPhotoCouple] = useState('');
  const [newPhotoLocation, setNewPhotoLocation] = useState('');
  const [newPhotoCategory, setNewPhotoCategory] = useState<any>('Wedding');
  const [newPhotoUrl, setNewPhotoUrl] = useState('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85');
  const [isAiTagging, setIsAiTagging] = useState(false);
  const [generatedTags, setGeneratedTags] = useState<string[]>([]);
  const [editorialDesc, setEditorialDesc] = useState('');

  // Call server-side Gemini API for auto-tagging
  const triggerAiAutoTag = async () => {
    setIsAiTagging(true);
    try {
      const res = await fetch('/api/ai-autotag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newPhotoTitle || 'Royal Wedding Photo',
          location: newPhotoLocation || 'Udaipur, India',
          category: newPhotoCategory,
          photographerNote: 'Cinematic lighting'
        })
      });
      const data = await res.json();
      if (data.tags) {
        setGeneratedTags(data.tags);
        setEditorialDesc(data.editorialDescription || '');
      }
    } catch (err) {
      console.error(err);
      setGeneratedTags(['#RoyalWedding', '#VogueStyle', '#PremBhiseFilms', '#UdaipurPalace']);
    } finally {
      setIsAiTagging(false);
    }
  };

  const handleAddPhoto = () => {
    if (!newPhotoTitle) return;
    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: newPhotoTitle,
      couple: newPhotoCouple || 'Royal Couple',
      location: newPhotoLocation || 'Udaipur',
      category: newPhotoCategory,
      imageUrl: newPhotoUrl,
      year: '2025',
      tags: generatedTags.length > 0 ? generatedTags : ['#RoyalWedding', '#Editorial'],
      photographerNote: editorialDesc
    };
    setGalleryItems([newItem, ...galleryItems]);
    setNewPhotoTitle('');
    setNewPhotoCouple('');
    setGeneratedTags([]);
    alert("Photo published to gallery successfully!");
  };

  const deletePhoto = (id: string) => {
    setGalleryItems(galleryItems.filter(i => i.id !== id));
  };

  const updateBookingStatus = (id: string, newStatus: any) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  return (
    <div className="min-h-screen bg-[#053C3C] text-white flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#0A4A4A] border-b md:border-b-0 md:border-r border-[#DCC58C]/20 p-6 flex flex-col justify-between shrink-0">
        <div>
          {/* Logo Header */}
          <div className="flex items-center space-x-3 mb-8 pb-6 border-b border-white/10">
            <div className="w-10 h-10 rounded-full border border-[#DCC58C] flex items-center justify-center bg-[#053C3C] text-[#DCC58C] font-cormorant font-bold text-lg">
              PB
            </div>
            <div>
              <span className="block font-cormorant text-lg font-semibold tracking-wider text-white">Prem Bhise</span>
              <span className="block font-poppins text-[9px] tracking-[0.3em] uppercase text-[#DCC58C]">Admin Studio</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Overview KPI', icon: LayoutDashboard },
              { id: 'gallery', label: 'Gallery Admin', icon: ImageIcon },
              { id: 'films', label: 'Films Manager', icon: Film },
              { id: 'bookings', label: 'Bookings & Orders', icon: Calendar },
              { id: 'inquiries', label: 'Inquiries Vault', icon: Inbox },
              { id: 'settings', label: 'Studio Settings', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-poppins text-xs transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-semibold shadow-md'
                      : 'text-[#D5E8E7]/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Return Button */}
        <div className="pt-6 border-t border-white/10 mt-6">
          <button
            onClick={onBackToHome}
            className="w-full py-2.5 rounded-xl border border-white/15 text-xs font-poppins text-[#D5E8E7] hover:border-[#DCC58C] hover:text-[#DCC58C] transition-colors flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to App</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        
        {/* TAB 1: KPI Dashboard Overview */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-cormorant text-4xl text-white font-light">Studio Performance Overview</h2>
              <p className="font-poppins text-xs text-[#D5E8E7]/70">Live analytics for Prem Bhise Photo &amp; Films.</p>
            </div>

            {/* Top Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Total Revenue (2025)', value: '₹1.85 Cr', desc: '+28% vs last year', icon: DollarSign },
                { title: 'Confirmed Weddings', value: '42 Weddings', desc: '8 Destination Abroad', icon: Calendar },
                { title: 'New Leads / Inquiries', value: '128 Enquiries', desc: '14 High Priority', icon: Inbox },
                { title: 'Website Visitors', value: '48.2K / mo', desc: 'Vogue feature surge', icon: Users }
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div key={i} className="p-6 rounded-2xl glass-panel border border-[#DCC58C]/20 space-y-3">
                    <div className="flex items-center justify-between text-[#DCC58C]">
                      <span className="font-poppins text-xs font-medium uppercase tracking-wider">{card.title}</span>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="block font-cormorant text-4xl font-semibold text-white">{card.value}</span>
                    <span className="font-poppins text-[10px] text-emerald-400 font-light">{card.desc}</span>
                  </div>
                );
              })}
            </div>

            {/* Upcoming Weddings Table */}
            <div className="p-6 rounded-2xl glass-panel border border-white/10 space-y-4">
              <h3 className="font-cormorant text-2xl text-[#DCC58C]">Upcoming Confirmed Shoot Schedule</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-poppins text-xs text-[#D5E8E7]">
                  <thead className="border-b border-white/10 text-[10px] uppercase text-[#DCC58C] tracking-widest">
                    <tr>
                      <th className="py-3 px-2">Code</th>
                      <th className="py-3 px-2">Couple</th>
                      <th className="py-3 px-2">Location &amp; Venue</th>
                      <th className="py-3 px-2">Date</th>
                      <th className="py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-white/5">
                        <td className="py-3 px-2 text-[#DCC58C] font-semibold">{b.bookingCode}</td>
                        <td className="py-3 px-2 text-white font-medium">{b.clientName} &amp; {b.partnerName}</td>
                        <td className="py-3 px-2">{b.venueName}, {b.locationCity}</td>
                        <td className="py-3 px-2">{b.weddingDate}</td>
                        <td className="py-3 px-2">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase ${
                            b.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Gallery Management + AI Auto Tagging */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            <div>
              <h2 className="font-cormorant text-4xl text-white font-light">Gallery Management &amp; AI Auto-Tagging</h2>
              <p className="font-poppins text-xs text-[#D5E8E7]/70">Upload new editorial wedding photos and let Gemini generate tags automatically.</p>
            </div>

            {/* Upload Box */}
            <div className="p-8 rounded-3xl glass-panel border border-[#DCC58C]/30 space-y-6">
              <h3 className="font-cormorant text-2xl text-[#DCC58C] flex items-center space-x-2">
                <Upload className="w-5 h-5 text-[#DCC58C]" />
                <span>Upload New Photo Asset</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Photo Title (e.g. Royal Vows)"
                  value={newPhotoTitle}
                  onChange={(e) => setNewPhotoTitle(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-xs text-white placeholder-white/40 focus:border-[#DCC58C] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Couple Name (e.g. Ananya & Rohan)"
                  value={newPhotoCouple}
                  onChange={(e) => setNewPhotoCouple(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-xs text-white placeholder-white/40 focus:border-[#DCC58C] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Location (e.g. Udaipur)"
                  value={newPhotoLocation}
                  onChange={(e) => setNewPhotoLocation(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-xs text-white placeholder-white/40 focus:border-[#DCC58C] focus:outline-none"
                />
              </div>

              {/* AI Auto Tagging Button */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={triggerAiAutoTag}
                  disabled={isAiTagging}
                  className="px-6 py-2.5 rounded-full bg-[#0A4A4A] border border-[#DCC58C] text-[#DCC58C] font-poppins text-xs font-semibold uppercase flex items-center space-x-2 hover:bg-[#DCC58C] hover:text-[#053C3C] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isAiTagging ? 'Gemini AI Tagging...' : 'AI Auto-Tag Photo with Gemini'}</span>
                </button>

                {generatedTags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {generatedTags.map((tag, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#DCC58C]/20 text-[#DCC58C] border border-[#DCC58C]/40">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleAddPhoto}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold uppercase shadow-lg"
              >
                Publish to Gallery
              </button>
            </div>

            {/* Gallery Grid Delete View */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {galleryItems.map((item) => (
                <div key={item.id} className="relative rounded-2xl overflow-hidden border border-white/10 group">
                  <img src={item.imageUrl} alt={item.title} referrerPolicy="no-referrer" className="w-full aspect-square object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-3 flex flex-col justify-between">
                    <span className="font-poppins text-[10px] text-[#DCC58C]">{item.title}</span>
                    <button
                      onClick={() => deletePhoto(item.id)}
                      className="p-2 rounded-full bg-red-600/80 text-white self-end hover:bg-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Booking & Order Status */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h2 className="font-cormorant text-4xl text-white font-light">Booking Records &amp; Orders</h2>
            
            <div className="space-y-4">
              {bookings.map((b) => (
                <div key={b.id} className="p-6 rounded-2xl glass-panel border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-poppins text-xs">
                  <div className="space-y-1">
                    <span className="text-[#DCC58C] font-semibold">{b.bookingCode}</span>
                    <h4 className="text-white font-cormorant text-2xl">{b.clientName} &amp; {b.partnerName}</h4>
                    <p className="text-[#D5E8E7]/70">{b.venueName}, {b.locationCity} ({b.weddingDate})</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <select
                      value={b.status}
                      onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#0A4A4A] border border-white/20 text-white text-xs"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <button
                      onClick={() => alert(`Invoice PDF generated for ${b.clientName}!`)}
                      className="p-2 rounded-xl bg-[#0A4A4A] border border-[#DCC58C]/40 text-[#DCC58C] hover:bg-[#DCC58C] hover:text-[#053C3C]"
                      title="Download PDF Invoice"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="space-y-6">
            <h2 className="font-cormorant text-4xl text-white font-light">Client Inquiries Vault</h2>
            
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-6 rounded-2xl glass-panel border border-white/10 space-y-2 font-poppins text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-[#DCC58C] text-sm">{inq.name}</span>
                    <span className="text-[10px] text-[#D5E8E7]/60">{inq.receivedAt}</span>
                  </div>
                  <p className="text-[#D5E8E7] italic font-light">"{inq.message}"</p>
                  <div className="flex space-x-4 text-[10px] text-[#D5E8E7]/70 pt-2 border-t border-white/5">
                    <span>Email: {inq.email}</span>
                    <span>Phone: {inq.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Studio Settings */}
        {activeTab === 'settings' && (
          <div className="p-8 rounded-3xl glass-panel border border-[#DCC58C]/30 space-y-6">
            <h2 className="font-cormorant text-3xl text-white font-light">Studio Branding &amp; Environment Settings</h2>
            
            <div className="space-y-4 max-w-xl text-xs font-poppins">
              <div>
                <label className="block text-[#D5E8E7]/80 mb-1">Studio Brand Name</label>
                <input type="text" defaultValue="Prem Bhise Photo & Films" className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white" />
              </div>
              <div>
                <label className="block text-[#D5E8E7]/80 mb-1">WhatsApp Notification Target Phone</label>
                <input type="text" defaultValue="+91 98200 12345" className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/15 text-white" />
              </div>
              <div>
                <label className="block text-[#D5E8E7]/80 mb-1">Gemini AI Model Alias</label>
                <input type="text" defaultValue="gemini-2.5-flash" disabled className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A]/50 border border-white/10 text-white/50" />
              </div>
              <button onClick={() => alert("Settings updated!")} className="px-8 py-3 rounded-full bg-[#DCC58C] text-[#053C3C] font-semibold uppercase">Save Studio Configuration</button>
            </div>
          </div>
        )}

      </main>

    </div>
  );
};
