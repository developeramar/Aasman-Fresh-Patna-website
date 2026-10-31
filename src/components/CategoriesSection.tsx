import React from 'react';
import { ArrowRight, ShoppingCart, Sparkles, Check } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/storeData';
import { Category } from '../types';

interface CategoriesSectionProps {
  onSelectCategory: (categoryId: string) => void;
  selectedCategory: string | null;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onSelectCategory,
  selectedCategory,
}) => {
  return (
    <section id="categories" className="py-16 sm:py-20 bg-[#F6F8F4] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-3">
              <ShoppingCart className="w-3.5 h-3.5 text-[#65B943]" />
              Organized Department Aisles
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight">
              Shop by Categories
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Browse through our comprehensively stocked departments at S.K. Puri, curated with premium national brands, everyday staples, and chilled refreshments.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="text-xs font-semibold text-gray-500 bg-white px-3.5 py-1.5 rounded-full border border-gray-200 shadow-xs">
              8 Core Supermarket Sections
            </span>
          </div>
        </div>

        {/* 8 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES_DATA.map((cat: Category, index) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 border cursor-pointer flex flex-col ${
                  isSelected
                    ? 'border-[#174D32] ring-2 ring-[#65B943]/40 shadow-md'
                    : 'border-gray-200/80 hover:border-[#174D32]/30'
                }`}
              >
                {/* Image Container with real store photography */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    loading="lazy"
                  />
                  
                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Aisle Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-wide uppercase border border-white/20">
                      {cat.itemCount}
                    </span>
                  </div>

                  {/* Tag / Category Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-lg bg-[#174D32]/90 backdrop-blur-md text-white text-[10px] font-semibold border border-white/20 flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-[#65B943]" />
                      {cat.tag}
                    </span>
                  </div>

                  {/* Category Hindi + English title over image bottom */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    {cat.hindiName && (
                      <p className="text-[11px] text-[#65B943] font-medium tracking-wide">
                        {cat.hindiName}
                      </p>
                    )}
                    <h3 className="text-base sm:text-lg font-bold font-heading drop-shadow-sm leading-tight text-white group-hover:text-[#65B943] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed mb-3">
                      {cat.description}
                    </p>

                    {/* Popular items pills */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {cat.popularItems.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="text-[10px] bg-gray-100 group-hover:bg-emerald-50 text-gray-700 group-hover:text-[#174D32] px-2 py-0.5 rounded-md transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#174D32] group-hover:text-[#65B943] transition-colors flex items-center gap-1">
                      <span>Explore Shelf</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                      In Store
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
