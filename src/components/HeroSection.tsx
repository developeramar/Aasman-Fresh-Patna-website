import React, { useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  Maximize2,
  CheckCircle2,
} from 'lucide-react';
import { STORE_INFO, STORE_IMAGES } from '../data/storeData';

interface HeroSectionProps {
  onExploreCategories: () => void;
  onVisitStore: () => void;
  onOpenLightbox?: (imageSrc: string, title: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCategories,
  onVisitStore,
  onOpenLightbox,
}) => {
  // Store view showcase options using user's real photographs
  const heroViews = [
    {
      id: 'signboard',
      title: 'Storefront & Signboard',
      badge: 'Official Exterior',
      src: STORE_IMAGES.signboard,
      caption: 'AASMAN FRESH SUPERMARKET • S.K. PURI (7 TO 11)',
    },
    {
      id: 'interior',
      title: 'Spacious Shopping Aisles',
      badge: 'Main Aisles',
      src: STORE_IMAGES.storeInteriorWide,
      caption: 'Brightly lit wide aisles with bakery, biscuits & breakfast items',
    },
    {
      id: 'refrigerator',
      title: 'Chilled Dairy & Beverages',
      badge: 'Chiller Zone',
      src: STORE_IMAGES.dairyRefrigerator,
      caption: 'Multi-deck refrigerated units for milk, butter, cheese & cold juices',
    },
    {
      id: 'cosmetics',
      title: 'Beauty & Skincare Shelf',
      badge: 'Premium Wall',
      src: STORE_IMAGES.beautyCosmeticsGlow,
      caption: 'The Body Shop, Lotus Herbals & cosmetics with LED display lighting',
    },
  ];

  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const currentView = heroViews[activeViewIndex];

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-[#F6F8F4] via-white to-white pt-6 pb-16 lg:pt-12 lg:pb-24">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#65B943]/10 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#174D32]/5 rounded-full blur-3xl -z-10 pointer-events-none transform -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Brand Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174D32]/10 border border-[#174D32]/15 text-[#174D32] text-xs font-semibold w-fit mb-5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#65B943] animate-ping" />
              <span>S.K. PURI</span>
              <span className="text-gray-400">•</span>
              <span className="text-[#65B943] font-bold">OPEN 7 TO 11</span>
              <span className="text-gray-400">•</span>
              <span>{STORE_INFO.tagline}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#202720] leading-[1.12] mb-6">
              Everything You Need,{' '}
              <span className="text-[#174D32] relative inline-block">
                All in One Place.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#65B943]/60 -z-10"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,6 Q50,12 100,4"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8 max-w-xl">
              Discover a world of everyday essentials, fresh choices and quality products at{' '}
              <strong className="text-[#174D32] font-bold">Aasman Fresh Supermarket</strong>. From fresh staples and chilled dairy to premium cosmetics and snacks, experience seamless shopping right in the heart of S.K. Puri.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <button
                onClick={onExploreCategories}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#174D32] hover:bg-[#0f3622] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 transform active:scale-95 group cursor-pointer"
              >
                <span>Explore Categories</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onVisitStore}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-[#174D32] text-sm font-bold border-2 border-[#174D32]/20 hover:border-[#174D32] shadow-xs transition-all duration-200 active:scale-95 cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#65B943]" />
                <span>Visit Our Store</span>
              </button>
            </div>

            {/* Quick Trust / Feature Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/80">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#174D32]">7 - 11</p>
                <p className="text-xs text-gray-500 font-medium">Daily Store Hours</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#174D32]">8+</p>
                <p className="text-xs text-gray-500 font-medium">Aisle Categories</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#65B943]">100%</p>
                <p className="text-xs text-gray-500 font-medium">Authentic Products</p>
              </div>
            </div>
          </div>

          {/* Right Column: Actual Store Photograph Presentation */}
          <div className="lg:col-span-6">
            <div className="relative group">
              {/* Outer decorative card frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border border-gray-200/80 p-2 sm:p-3">
                {/* Main Hero Photograph with object-cover */}
                <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-gray-900">
                  <img
                    src={currentView.src}
                    alt={currentView.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 pointer-events-none" />

                  {/* Top Bar with Badge & Expand trigger */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/20">
                      <span className="w-2 h-2 rounded-full bg-[#65B943]" />
                      {currentView.badge}
                    </span>

                    {onOpenLightbox && (
                      <button
                        onClick={() => onOpenLightbox(currentView.src, currentView.title)}
                        className="p-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-colors cursor-pointer"
                        title="View Full Resolution"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                    <p className="text-xs font-medium text-[#65B943] uppercase tracking-wider mb-0.5">
                      Actual Store Photograph
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold font-heading drop-shadow-sm">
                      {currentView.title}
                    </h3>
                    <p className="text-xs text-gray-200/90 line-clamp-1 mt-0.5">
                      {currentView.caption}
                    </p>
                  </div>
                </div>

                {/* Interactive Store View Switcher Thumbnails */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      Explore Store Views:
                    </span>
                    <span className="text-[11px] text-[#174D32] font-semibold">
                      {activeViewIndex + 1} of {heroViews.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {heroViews.map((view, idx) => (
                      <button
                        key={view.id}
                        onClick={() => setActiveViewIndex(idx)}
                        className={`relative rounded-xl overflow-hidden aspect-[4/3] border-2 transition-all cursor-pointer group/thumb ${
                          activeViewIndex === idx
                            ? 'border-[#174D32] ring-2 ring-[#65B943]/30 scale-[1.02]'
                            : 'border-transparent opacity-70 hover:opacity-100 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={view.src}
                          alt={view.title}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className={`absolute inset-0 transition-opacity ${
                            activeViewIndex === idx
                              ? 'bg-transparent'
                              : 'bg-black/30 group-hover/thumb:bg-black/10'
                          }`}
                        />
                        <div className="absolute bottom-1 left-1 right-1">
                          <p className="text-[9px] font-bold text-white truncate drop-shadow">
                            {view.badge}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating verified badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-gray-100 animate-bounce-slight">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#174D32] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#65B943]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">S.K. Puri Benchmark</p>
                  <p className="text-[10px] text-gray-500">Premium Shopping Experience</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
