/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { StoreGallerySection } from './components/StoreGallerySection';
import { AboutUsSection } from './components/AboutUsSection';
import { VisitStoreSection } from './components/VisitStoreSection';
import { Footer } from './components/Footer';
import { ShareModal } from './components/ShareModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Product } from './types';
import { Share2, ArrowUp, Sparkles, MapPin } from 'lucide-react';
import { STORE_INFO } from './data/storeData';

export default function App() {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);

  // Smooth scroll helper
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryFilter(categoryId);
    // Smooth scroll down to featured products
    scrollToSection('featured-products');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202720] font-sans">
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar onOpenShare={() => setIsShareModalOpen(true)} />

      {/* 2. Sticky Navbar with Search Demo */}
      <Navbar
        onOpenShare={() => setIsShareModalOpen(true)}
        onSelectCategory={handleSelectCategory}
        onSelectProduct={(prodId) => {
          // If product found, trigger modal
          const found = (window as any)._allProducts?.find((p: Product) => p.id === prodId);
          if (found) setSelectedProduct(found);
        }}
      />

      {/* Main Page Content */}
      <main className="flex-grow">
        {/* 3. Hero Section (Split Layout with Real Store Photographs) */}
        <HeroSection
          onExploreCategories={() => scrollToSection('categories')}
          onVisitStore={() => scrollToSection('visit-store')}
        />

        {/* 4. Shop by Categories (8 Categories with Store Photos) */}
        <CategoriesSection
          onSelectCategory={handleSelectCategory}
          selectedCategory={selectedCategoryFilter}
        />

        {/* 5. Featured Products ("Available In Store") */}
        <FeaturedProductsSection
          onOpenProductModal={(product) => setSelectedProduct(product)}
          selectedCategoryFilter={selectedCategoryFilter}
          onClearCategoryFilter={() => setSelectedCategoryFilter(null)}
        />

        {/* 6. Why Choose Us (4 Feature Cards) */}
        <WhyChooseUsSection />

        {/* 7. Our Store Gallery (Very Important Section with All 7 Photo Subjects) */}
        <StoreGallerySection />

        {/* 8. About Us */}
        <AboutUsSection />

        {/* 9. Visit Our Store (S.K. PURI, 7 TO 11, Exterior Signboard) */}
        <VisitStoreSection onOpenShare={() => setIsShareModalOpen(true)} />
      </main>

      {/* 10. Footer */}
      <Footer
        onOpenShare={() => setIsShareModalOpen(true)}
        onSelectCategory={handleSelectCategory}
      />

      {/* Floating Share Demo Website Button (bottom-right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <button
          onClick={() => setIsShareModalOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#174D32] hover:bg-[#0f3622] text-white shadow-xl hover:shadow-2xl border-2 border-white/20 font-bold text-xs sm:text-sm transition-all duration-200 transform hover:scale-105 active:scale-95 cursor-pointer group"
          title="Share Demo Website Link"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#65B943] animate-ping" />
          <Share2 className="w-4 h-4 text-[#65B943] group-hover:rotate-12 transition-transform" />
          <span>Share Demo Link</span>
        </button>
      </div>

      {/* Share Modal Dialog */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      {/* In-Store Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenShare={() => {
          setSelectedProduct(null);
          setIsShareModalOpen(true);
        }}
      />
    </div>
  );
}
