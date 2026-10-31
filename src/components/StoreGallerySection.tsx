import React, { useState } from 'react';
import {
  Camera,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  MapPin,
  Clock,
  Layers,
} from 'lucide-react';
import { GALLERY_PHOTOS_DATA } from '../data/storeData';
import { GalleryPhoto } from '../types';

export const StoreGallerySection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'All Photographs' },
    { id: 'storefront', label: 'Storefront & Signboard' },
    { id: 'aisles', label: 'Aisles & Interior' },
    { id: 'dairy', label: 'Chilled Dairy & Drinks' },
    { id: 'personal-care', label: 'Cosmetics & Grooming' },
    { id: 'snacks', label: 'Snacks & Dry Fruits' },
    { id: 'ambiance', label: 'Store Ambiance' },
  ];

  const filteredPhotos = GALLERY_PHOTOS_DATA.filter((photo) => {
    if (selectedFilter === 'all') return true;
    return photo.category === selectedFilter;
  });

  const handleOpenLightbox = (photoId: string) => {
    const idx = GALLERY_PHOTOS_DATA.findIndex((p) => p.id === photoId);
    if (idx !== -1) setActiveLightboxIndex(idx);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % GALLERY_PHOTOS_DATA.length);
    }
  };

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(
        (activeLightboxIndex - 1 + GALLERY_PHOTOS_DATA.length) % GALLERY_PHOTOS_DATA.length
      );
    }
  };

  const activePhoto = activeLightboxIndex !== null ? GALLERY_PHOTOS_DATA[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-3">
            <Camera className="w-3.5 h-3.5 text-[#65B943]" />
            Real In-Store Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight">
            Our Store Gallery
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Take a visual tour inside <strong>AASMAN FRESH SUPERMARKET</strong> at S.K. Puri. Explore our actual exterior signage, wide grocery aisles, chilled dairy units, premium cosmetics shelves, and calming ambiance.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-10 gap-2 scrollbar-none">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedFilter === f.id
                  ? 'bg-[#174D32] text-white shadow-sm'
                  : 'bg-[#F6F8F4] hover:bg-gray-200/80 text-gray-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid - Combination of Large Featured and Supporting Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[280px]">
          {filteredPhotos.map((photo, index) => {
            // Apply varied spans for an organic, premium visual hierarchy
            const isWide = photo.isFeatured && (photo.category === 'storefront' || photo.category === 'aisles');
            const isTall = photo.aspect === 'tall' || photo.category === 'ambiance';

            let spanClasses = 'col-span-1 row-span-1';
            if (isWide && selectedFilter === 'all') {
              spanClasses = 'col-span-1 sm:col-span-2 row-span-1 sm:row-span-2';
            } else if (isTall && selectedFilter === 'all') {
              spanClasses = 'col-span-1 row-span-1 sm:row-span-2';
            }

            return (
              <div
                key={photo.id}
                onClick={() => handleOpenLightbox(photo.id)}
                className={`group relative rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer border border-gray-200/80 ${spanClasses}`}
              >
                {/* Real Store Photo with object-fit: cover */}
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                  loading="lazy"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wide uppercase border border-white/20">
                    {photo.tag}
                  </span>
                  <div className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Bottom Caption and Title */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <h3 className="text-sm sm:text-base font-bold font-heading line-clamp-1 group-hover:text-[#65B943] transition-colors drop-shadow-sm">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-gray-200/90 line-clamp-2 mt-1 leading-snug">
                    {photo.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Footer Note */}
        <div className="mt-12 text-center text-xs text-gray-500 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-[#65B943]" />
          <span>All photographs displayed are authentic captures of our store located in S.K. Puri.</span>
        </div>

      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveLightboxIndex(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors z-20 cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            onClick={handlePrevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/20 transition-all z-20 cursor-pointer"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/75 text-white border border-white/20 transition-all z-20 cursor-pointer"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div
            className="relative max-w-4xl max-h-[90vh] bg-[#111] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image viewer */}
            <div className="flex-1 overflow-hidden flex items-center justify-center bg-black/50 p-2">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg"
              />
            </div>

            {/* Photo Details Bar */}
            <div className="p-4 sm:p-5 bg-[#174D32] text-white">
              <div className="flex items-center justify-between gap-4 mb-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#65B943] text-black text-[10px] font-extrabold uppercase">
                    {activePhoto.tag}
                  </span>
                  <span className="text-xs text-emerald-200">
                    AASMAN FRESH • S.K. PURI
                  </span>
                </div>
                <span className="text-xs text-emerald-200 font-mono">
                  {(activeLightboxIndex ?? 0) + 1} / {GALLERY_PHOTOS_DATA.length}
                </span>
              </div>

              <h4 className="text-base sm:text-lg font-bold font-heading">{activePhoto.title}</h4>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                {activePhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
