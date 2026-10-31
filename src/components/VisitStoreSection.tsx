import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  Navigation,
  Compass,
  Phone,
  CheckCircle,
  Share2,
  Calendar,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { STORE_INFO, STORE_IMAGES } from '../data/storeData';

interface VisitStoreSectionProps {
  onOpenShare: () => void;
}

export const VisitStoreSection: React.FC<VisitStoreSectionProps> = ({ onOpenShare }) => {
  const [showDirectionsModal, setShowDirectionsModal] = useState(false);

  return (
    <section id="visit-store" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5 text-[#65B943]" />
            Store Location & Hours
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight">
            Visit Our Store
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Conveniently located at <strong>S.K. PURI</strong>. Stop by for your everyday groceries, cold dairy, confectionery, and personal care essentials.
          </p>
        </div>

        {/* Location Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Store Details & Map Placeholder */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            
            {/* Main Store Identity Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#F6F8F4] border border-gray-200/90 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-wider text-[#65B943] uppercase">
                    Your Neighborhood Supermarket
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#174D32] font-heading mt-1">
                    {STORE_INFO.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-3 py-1 rounded-full bg-[#174D32] text-white text-xs font-bold">
                      {STORE_INFO.locationIdentifier}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#65B943]/20 text-[#174D32] text-xs font-bold border border-[#65B943]/30">
                      STORE BOARD: {STORE_INFO.storeBoardText}
                    </span>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-gray-200 flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-6 h-6 text-[#174D32]" />
                </div>
              </div>

              {/* Timing & Hours Details */}
              <div className="mt-6 pt-6 border-t border-gray-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-white shadow-2xs text-[#174D32] shrink-0">
                    <Clock className="w-4 h-4 text-[#65B943]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Operating Hours</p>
                    <p className="text-xs text-gray-600 mt-0.5">7:00 AM – 11:00 PM</p>
                    <p className="text-[10px] text-[#65B943] font-semibold">Open All 7 Days</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-white shadow-2xs text-[#174D32] shrink-0">
                    <Compass className="w-4 h-4 text-[#65B943]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Location Identifier</p>
                    <p className="text-xs text-gray-600 mt-0.5">{STORE_INFO.locationIdentifier}</p>
                    <p className="text-[10px] text-gray-500">Centrally Accessible</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setShowDirectionsModal(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#174D32] hover:bg-[#0f3622] text-white text-xs sm:text-sm font-bold shadow-sm transition-all active:scale-95 cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-[#65B943]" />
                  <span>Get Directions</span>
                </button>

                <button
                  onClick={onOpenShare}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold border border-gray-300 transition-all cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#65B943]" />
                  <span>Share Location</span>
                </button>
              </div>
            </div>

            {/* Interactive Map Placeholder Card */}
            <div className="relative rounded-3xl overflow-hidden border border-gray-200/90 shadow-sm bg-slate-50 aspect-[16/9] flex flex-col justify-between p-6">
              {/* Map grid graphical simulation */}
              <div className="absolute inset-0 opacity-40 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                  {/* Stylized road arteries */}
                  <path d="M-20,120 Q180,60 400,100 T800,90" fill="none" stroke="#e2e8f0" strokeWidth="12" />
                  <path d="M120,-20 Q160,180 200,400" fill="none" stroke="#e2e8f0" strokeWidth="14" />
                  <path d="M-20,120 Q180,60 400,100 T800,90" fill="none" stroke="#cbd5e1" strokeWidth="6" />
                  <path d="M120,-20 Q160,180 200,400" fill="none" stroke="#cbd5e1" strokeWidth="6" />
                </svg>
              </div>

              {/* Map Top Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-gray-700 shadow-xs border border-gray-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#174D32]" />
                  <span>S.K. PURI MAP VIEW</span>
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white/90 text-[10px] font-mono text-gray-500 shadow-xs">
                  AASMAN FRESH
                </span>
              </div>

              {/* Centered Map Pin for S.K. PURI */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-[#174D32] text-white flex items-center justify-center shadow-xl ring-4 ring-[#65B943]/40 animate-bounce">
                    <ShoppingBag className="w-6 h-6 text-[#65B943]" />
                  </div>
                  <div className="w-3 h-3 bg-[#174D32] rotate-45 mx-auto -mt-1.5" />
                </div>
                <div className="mt-2 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg shadow-md border border-gray-200 text-center">
                  <p className="text-xs font-extrabold text-[#174D32]">AASMAN FRESH SUPERMARKET</p>
                  <p className="text-[10px] text-gray-500">S.K. PURI • 7 TO 11</p>
                </div>
              </div>

              {/* Map Bottom prompt */}
              <div className="relative z-10 flex items-center justify-between text-[11px] text-gray-500">
                <span>Interactive Location Landmark</span>
                <button
                  onClick={() => setShowDirectionsModal(true)}
                  className="font-bold text-[#174D32] hover:text-[#65B943] transition-colors"
                >
                  View Route Info →
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Actual Storefront Signboard Photograph Showcase */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="h-full rounded-3xl overflow-hidden border border-gray-200/90 shadow-xl bg-white flex flex-col">
              
              {/* Actual Store Signboard Image */}
              <div className="relative aspect-[16/11] sm:aspect-[4/3] bg-gray-900 overflow-hidden">
                <img
                  src={STORE_IMAGES.signboard}
                  alt="Aasman Fresh Supermarket Exterior Signboard at S.K. Puri"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                    Official Exterior Signboard
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#65B943] uppercase tracking-wider">
                      Look for this sign
                    </span>
                    <span className="text-white/60">•</span>
                    <span className="text-xs text-white/90">7 TO 11 • S.K. PURI</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-heading leading-tight">
                    AASMAN FRESH SUPERMARKET
                  </h3>
                  <p className="text-xs text-emerald-100/90 mt-1">
                    Recognizable illuminated storefront with iconic leaf & cart emblem.
                  </p>
                </div>
              </div>

              {/* In-Store Amenities checklist */}
              <div className="p-6 bg-white flex-1 flex flex-col justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Store Amenities & Services
                </h4>

                <div className="grid grid-cols-2 gap-3 text-xs text-gray-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Air-Conditioned Comfort</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Wide Shopping Aisles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Carts & Baskets Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Multiple Checkout Counters</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Daily Fresh Stocking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#65B943]" />
                    <span>Peaceful Shopping Vibe</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                  <span>Store Timings: <strong>7:00 AM – 11:00 PM</strong></span>
                  <span className="text-[#174D32] font-semibold">S.K. PURI</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Directions Modal */}
      {showDirectionsModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowDirectionsModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-2xl bg-emerald-50 text-[#174D32]">
                  <Navigation className="w-5 h-5 text-[#65B943]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-900 font-heading">
                    Directions to Aasman Fresh
                  </h4>
                  <p className="text-xs text-gray-500">S.K. PURI • 7 TO 11</p>
                </div>
              </div>
              <button
                onClick={() => setShowDirectionsModal(false)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs text-gray-600 mb-6 bg-[#F6F8F4] p-4 rounded-2xl border border-gray-200">
              <p>
                📍 <strong>Location Identifier:</strong> AASMAN FRESH SUPERMARKET is situated in <strong>S.K. PURI</strong>.
              </p>
              <p>
                🏢 <strong>Storefront Landmark:</strong> Look for the prominent dark signboard marked with the glowing green leaf cart logo and the text <strong>&quot;AASMAN FRESH SUPERMARKET&quot;</strong> and <strong>&quot;7 TO 11&quot;</strong>.
              </p>
              <p>
                ⏰ <strong>Timings:</strong> Open daily from <strong>7:00 AM to 11:00 PM</strong> for convenient morning or late evening shopping.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowDirectionsModal(false);
                  onOpenShare();
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#174D32] hover:bg-[#0f3622] text-white text-xs font-bold transition-colors"
              >
                Share Store Details
              </button>
              <button
                onClick={() => setShowDirectionsModal(false)}
                className="py-2.5 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
