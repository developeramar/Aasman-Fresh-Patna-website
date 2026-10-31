import React from 'react';
import { X, CheckCircle, MapPin, Tag, Sparkles, Share2 } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenShare: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenShare,
}) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Container */}
        <div className="relative aspect-[16/10] w-full bg-gray-900 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full bg-[#174D32] text-white text-xs font-bold shadow-md">
                {product.badge}
              </span>
            </div>
          )}

          {/* Title on Image */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-xs font-bold uppercase tracking-wider text-[#65B943]">
              {product.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading drop-shadow-sm mt-0.5">
              {product.name}
            </h3>
          </div>
        </div>

        {/* Modal Details Body */}
        <div className="p-6 space-y-4">
          {/* Availability Status */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200/60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#65B943]" />
              <span className="text-xs font-bold text-emerald-900">
                {product.availability}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700">
              S.K. PURI STORE
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
              Product Overview
            </h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Shelf Location */}
          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F6F8F4] border border-gray-200">
            <MapPin className="w-4 h-4 text-[#174D32] shrink-0" />
            <div>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Store Shelf Location</p>
              <p className="text-xs font-bold text-gray-800">{product.shelfLocation}</p>
            </div>
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Highlights</p>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Actions */}
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
            <button
              onClick={onOpenShare}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#174D32] transition-colors"
            >
              <Share2 className="w-4 h-4 text-[#65B943]" />
              <span>Share Item</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#174D32] hover:bg-[#0f3622] text-white text-xs font-bold shadow-xs transition-colors"
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
