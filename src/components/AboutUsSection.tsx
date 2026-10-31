import React from 'react';
import {
  Sparkles,
  CheckCircle,
  MapPin,
  Clock,
  HeartHandshake,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { STORE_INFO, STORE_IMAGES } from '../data/storeData';

export const AboutUsSection: React.FC = () => {
  return (
    <section id="about-us" className="py-16 sm:py-24 bg-[#F6F8F4] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Showcase (Buddha Showpiece & Supermarket Aisle) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative">
              {/* Main Image: Wide Grocery Store */}
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
                <img
                  src={STORE_IMAGES.storeInteriorWide}
                  alt="Aasman Fresh Supermarket Interior"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>

              {/* Overlapping Secondary Card: Buddha Showpiece welcoming statue */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 w-48 sm:w-60 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <div className="relative aspect-[3/4] bg-gray-900">
                  <img
                    src={STORE_IMAGES.buddhaShowpiece}
                    alt="Decorative Buddha water showpiece"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[10px] text-[#65B943] font-bold uppercase tracking-wider">
                      Welcoming Ambiance
                    </p>
                    <p className="text-xs font-semibold leading-tight drop-shadow">
                      Peaceful & Pleasant Store Vibe
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Trust Pill */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-[#174D32] text-white px-4 py-2.5 rounded-2xl shadow-lg flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#65B943] animate-pulse" />
                <span className="text-xs font-bold font-heading">
                  7 TO 11 • S.K. PURI
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Editorial Content */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#65B943]" />
              About Our Supermarket
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight leading-tight mb-6">
              Welcome to <br />
              <span className="text-[#174D32]">Aasman Fresh Supermarket</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                <strong>Aasman Fresh Supermarket</strong> is a modern shopping destination in S.K. Puri dedicated to fulfilling your everyday household needs under one comfortable, fully air-conditioned roof.
              </p>

              <p>
                Our store is thoughtfully organized across broad aisles to provide a complete shopping experience—from staple food grains, pulses, and edible oils to savory namkeen, healthy roasted dry fruits, chocolates, and cold beverages.
              </p>

              <p>
                We take special pride in our dedicated refrigerated dairy zone keeping essentials perfectly chilled, as well as an illuminated personal care and cosmetics showcase featuring reputable wellness and skincare brands.
              </p>
            </div>

            {/* In-Store Hallmarks */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#65B943] shrink-0" />
                <span className="text-xs font-semibold text-gray-800">
                  Comprehensive Grocery Aisles
                </span>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#65B943] shrink-0" />
                <span className="text-xs font-semibold text-gray-800">
                  Temperature-Controlled Chillers
                </span>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#65B943] shrink-0" />
                <span className="text-xs font-semibold text-gray-800">
                  Specialty Cosmetics & Body Care
                </span>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/80 shadow-2xs">
                <CheckCircle className="w-4 h-4 text-[#65B943] shrink-0" />
                <span className="text-xs font-semibold text-gray-800">
                  Daily 7:00 AM to 11:00 PM Service
                </span>
              </div>
            </div>

            {/* Quick Action */}
            <div className="mt-8 flex items-center gap-4">
              <a
                href="#visit-store"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#174D32] hover:bg-[#0f3622] text-white text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95"
              >
                <MapPin className="w-4 h-4 text-[#65B943]" />
                <span>Visit Us at S.K. Puri</span>
              </a>

              <a
                href="#categories"
                className="text-xs sm:text-sm font-bold text-[#174D32] hover:text-[#65B943] transition-colors"
              >
                Explore All Categories →
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
