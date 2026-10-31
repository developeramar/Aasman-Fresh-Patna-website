import React, { useState, useMemo } from 'react';
import {
  CheckCircle,
  MapPin,
  Sparkles,
  Eye,
  Info,
  Filter,
  Layers,
} from 'lucide-react';
import { FEATURED_PRODUCTS_DATA } from '../data/storeData';
import { Product } from '../types';

interface FeaturedProductsSectionProps {
  onOpenProductModal: (product: Product) => void;
  selectedCategoryFilter: string | null;
  onClearCategoryFilter: () => void;
}

export const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  onOpenProductModal,
  selectedCategoryFilter,
  onClearCategoryFilter,
}) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  // Filter tabs
  const tabs = [
    'All',
    'Dry Fruits & Nuts',
    'Beauty & Cosmetics',
    'Dairy & Beverages',
    'Groceries & Staples',
    'Personal Care',
    'Chocolates & Confectionery',
    'Snacks & Namkeen',
  ];

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return FEATURED_PRODUCTS_DATA.filter((item) => {
      if (activeTab !== 'All' && item.category !== activeTab) {
        return false;
      }
      return true;
    });
  }, [activeTab]);

  return (
    <section id="featured-products" className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#65B943]" />
            In-Store Featured Selection
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight">
            Handpicked Products Available in Our Store
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Real products captured straight from our shelves at S.K. Puri—from wholesome roasted puffed chana and fragrant body washes to refreshing gourmet beverage syrups.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 scrollbar-none gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#174D32] text-white shadow-sm scale-102'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="group bg-white rounded-2xl border border-gray-200/90 hover:border-[#174D32]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Product Photograph Container */}
              <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                  loading="lazy"
                />

                {/* Gradient shade */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

                {/* Badge top-left */}
                {prod.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#174D32] text-white text-[10px] font-bold tracking-wide shadow-xs">
                      {prod.badge}
                    </span>
                  </div>
                )}

                {/* Quick View Button on Hover */}
                <button
                  onClick={() => onOpenProductModal(prod)}
                  className="absolute bottom-3 right-3 p-2 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-md transition-transform transform active:scale-90 opacity-90 group-hover:opacity-100 cursor-pointer"
                  title="View Store Shelf Details"
                >
                  <Eye className="w-4 h-4 text-[#174D32]" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category Pill */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#65B943]">
                    {prod.category}
                  </span>

                  {/* Title */}
                  <h3 className="font-bold text-gray-900 text-sm mt-1 mb-1.5 leading-snug group-hover:text-[#174D32] transition-colors line-clamp-1">
                    {prod.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">
                    {prod.description}
                  </p>

                  {/* Shelf Location Tag */}
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-600 bg-[#F6F8F4] px-2.5 py-1 rounded-lg mb-3">
                    <MapPin className="w-3 h-3 text-[#174D32] shrink-0" />
                    <span className="truncate">{prod.shelfLocation}</span>
                  </div>
                </div>

                {/* Card Bottom: Authentic "Available In Store" Status */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200/60">
                    <CheckCircle className="w-3.5 h-3.5 text-[#65B943]" />
                    <span>{prod.availability}</span>
                  </div>

                  <button
                    onClick={() => onOpenProductModal(prod)}
                    className="text-xs font-semibold text-[#174D32] hover:text-[#65B943] transition-colors flex items-center gap-0.5 cursor-pointer"
                  >
                    <span>Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notice regarding pricing */}
        <div className="mt-10 p-4 rounded-2xl bg-[#F6F8F4] border border-gray-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#174D32] shrink-0" />
            <span>
              All products listed above are verified from in-store stock at S.K. Puri. Visit the store directly for latest batches, sizes, and friendly assistance.
            </span>
          </div>
          <span className="font-bold text-[#174D32] shrink-0">
            Open 7:00 AM – 11:00 PM
          </span>
        </div>

      </div>
    </section>
  );
};
