import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserCheck, Lock, CheckCircle2, Download, Heart, Play, FileText, ArrowRight, Sparkles, Clock, DollarSign, Image as ImageIcon } from 'lucide-react';
import { DEMO_CLIENT_PORTAL } from '../data/mockData';
import { ClientPortalAccount } from '../types';

interface Props {
  onBackToHome: () => void;
}

export const ClientPortal: React.FC<Props> = ({ onBackToHome }) => {
  const [clientCode, setClientCode] = useState<string>('DEMO-ROHAN-ANANYA');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Pre-logged in demo for seamless review
  const [account, setAccount] = useState<ClientPortalAccount>(DEMO_CLIENT_PORTAL);
  const [activeTab, setActiveTab] = useState<'status' | 'gallery' | 'film' | 'invoice'>('status');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientCode.trim()) {
      setIsLoggedIn(true);
    }
  };

  const toggleFavorite = (photoId: string) => {
    const isFav = account.favoritePhotoIds.includes(photoId);
    const updatedFavs = isFav
      ? account.favoritePhotoIds.filter((id) => id !== photoId)
      : [...account.favoritePhotoIds, photoId];

    setAccount({ ...account, favoritePhotoIds: updatedFavs });
  };

  const stepsList = ['Raw Import', 'Culling', 'Color Grading', 'Album Proofing', 'Delivered'];

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-white">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-6 border-b border-white/10 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/20 text-[#DCC58C] text-xs font-poppins tracking-[0.2em] uppercase mb-2">
            <UserCheck className="w-3.5 h-3.5 text-[#4FB8B1]" />
            <span>Private Client Portal</span>
          </div>
          <h2 className="font-cormorant text-3xl sm:text-5xl font-light text-white">
            Client Album &amp; Editing Experience
          </h2>
        </div>

        <button
          onClick={onBackToHome}
          className="px-5 py-2 rounded-full border border-white/20 text-xs font-poppins text-[#D5E8E7] hover:border-[#DCC58C] hover:text-[#DCC58C] transition-colors"
        >
          Return to Main Site
        </button>
      </div>

      {!isLoggedIn ? (
        /* Client Login Card */
        <div className="max-w-md mx-auto my-12 p-8 rounded-3xl glass-panel border border-[#DCC58C]/30 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#0A4A4A] border border-[#DCC58C]/40 mx-auto flex items-center justify-center text-[#DCC58C]">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <h3 className="font-cormorant text-3xl text-white font-light">Client Access</h3>
            <p className="font-poppins text-xs text-[#D5E8E7]/70 font-light mt-1">
              Enter your secret client code sent via email to access your wedding photos and editing pipeline.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              value={clientCode}
              onChange={(e) => setClientCode(e.target.value)}
              placeholder="e.g. DEMO-ROHAN-ANANYA"
              className="w-full px-4 py-3 rounded-xl bg-[#0A4A4A] border border-white/20 text-white text-center focus:border-[#DCC58C] focus:outline-none text-xs font-poppins tracking-widest uppercase"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#DCC58C] to-[#B89B5E] text-[#053C3C] font-poppins text-xs font-semibold tracking-widest uppercase shadow-lg"
            >
              Access Vault
            </button>
          </form>

          <p className="font-poppins text-[10px] text-[#D5E8E7]/50">
            Demo Code: <span className="text-[#DCC58C]">DEMO-ROHAN-ANANYA</span>
          </p>
        </div>
      ) : (
        /* Logged In Vault Interface */
        <div className="space-y-8">
          
          {/* Couple Banner */}
          <div className="relative rounded-3xl overflow-hidden border border-[#DCC58C]/30 bg-[#0A4A4A] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="font-poppins text-xs tracking-[0.3em] text-[#DCC58C] uppercase">
                Welcome back, {account.coupleName}
              </span>
              <h3 className="font-cormorant text-4xl sm:text-5xl font-light text-white">
                {account.venue}
              </h3>
              <p className="font-poppins text-xs text-[#D5E8E7]/70">
                Wedding Date: {account.weddingDate} • Code: <span className="text-[#DCC58C]">{account.clientCode}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveTab('status')}
                className={`px-4 py-2 rounded-full text-xs font-poppins tracking-wider uppercase transition-all ${
                  activeTab === 'status' ? 'bg-[#DCC58C] text-[#053C3C] font-semibold' : 'bg-[#053C3C] border border-white/10'
                }`}
              >
                Progress Tracker
              </button>
              <button
                onClick={() => setActiveTab('gallery')}
                className={`px-4 py-2 rounded-full text-xs font-poppins tracking-wider uppercase transition-all ${
                  activeTab === 'gallery' ? 'bg-[#DCC58C] text-[#053C3C] font-semibold' : 'bg-[#053C3C] border border-white/10'
                }`}
              >
                Proof Gallery ({account.favoritePhotoIds.length} Saved)
              </button>
              <button
                onClick={() => setActiveTab('film')}
                className={`px-4 py-2 rounded-full text-xs font-poppins tracking-wider uppercase transition-all ${
                  activeTab === 'film' ? 'bg-[#DCC58C] text-[#053C3C] font-semibold' : 'bg-[#053C3C] border border-white/10'
                }`}
              >
                4K Film Stream
              </button>
            </div>
          </div>

          {/* TAB 1: Live Progress Pipeline */}
          {activeTab === 'status' && (
            <div className="p-8 rounded-3xl glass-panel border border-[#DCC58C]/30 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                    Post-Production Pipeline Status
                  </h4>
                  <p className="font-poppins text-xs text-[#D5E8E7]/80 font-light mt-1">
                    Current Stage: <span className="text-white font-semibold">{account.editingStatus}</span> ({account.progressPercentage}% Completed)
                  </p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#0A4A4A] border border-[#DCC58C]/30 text-xs font-poppins text-[#DCC58C]">
                  Delivered: {account.deliveredPhotosCount} / {account.totalPhotos} Photos
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-[#1E7C78] via-[#DCC58C] to-[#4FB8B1] transition-all duration-1000"
                  style={{ width: `${account.progressPercentage}%` }}
                />
              </div>

              {/* Step Flow Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-2">
                {stepsList.map((stepName, idx) => {
                  const currentIdx = stepsList.indexOf(account.editingStatus);
                  const isDone = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div
                      key={stepName}
                      className={`p-4 rounded-2xl border text-center space-y-2 transition-all ${
                        isCurrent
                          ? 'border-[#DCC58C] bg-[#0A4A4A] shadow-[0_0_20px_rgba(220,197,140,0.3)]'
                          : isDone
                          ? 'border-[#4FB8B1]/40 bg-[#0A4A4A]/50 text-white'
                          : 'border-white/10 bg-[#0A4A4A]/20 opacity-40'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-xs font-bold ${
                        isDone ? 'bg-[#DCC58C] text-[#053C3C]' : 'bg-white/10 text-white'
                      }`}>
                        {idx + 1}
                      </div>
                      <span className="block font-poppins text-xs font-medium">{stepName}</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-[#0A4A4A] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <Download className="w-5 h-5 text-[#DCC58C]" />
                  <div>
                    <span className="block font-cormorant text-lg text-white">Full RAW &amp; Master Drive Download</span>
                    <span className="font-poppins text-[11px] text-[#D5E8E7]/70">High-Res ZIP archives formatted for fine-art print framing.</span>
                  </div>
                </div>
                <button
                  onClick={() => alert("High-Res Zip Archive download link active!")}
                  className="px-6 py-2 rounded-full bg-[#DCC58C] text-[#053C3C] font-poppins text-xs font-semibold uppercase"
                >
                  Download High-Res ZIP
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: Proof Gallery & Favorite Selector */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                  Select Favorites For Custom Album Print
                </h4>
                <span className="font-poppins text-xs text-[#D5E8E7]">
                  {account.favoritePhotoIds.length} Photos Selected
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {account.cullingPhotos.map((photo) => {
                  const isFav = account.favoritePhotoIds.includes(photo.id);
                  return (
                    <div
                      key={photo.id}
                      onClick={() => toggleFavorite(photo.id)}
                      className={`relative rounded-2xl overflow-hidden border cursor-pointer group transition-all ${
                        isFav ? 'border-2 border-[#DCC58C] shadow-[0_0_20px_rgba(220,197,140,0.4)]' : 'border-white/10'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.title}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-square object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md">
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-[#DCC58C] text-[#DCC58C]' : 'text-white'}`} />
                      </div>
                      <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                        <span className="block font-poppins text-[10px] text-white">{photo.title}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: 4K Film Stream */}
          {activeTab === 'film' && (
            <div className="p-8 rounded-3xl glass-panel border border-[#DCC58C]/30 space-y-6">
              <h4 className="font-cormorant text-2xl text-[#DCC58C] uppercase tracking-wider">
                Private 4K Wedding Cinema Stream
              </h4>

              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10">
                <iframe
                  src={account.filmVideoUrl}
                  title="Wedding Film"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
