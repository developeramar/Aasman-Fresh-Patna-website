import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowUp,
  Share2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Logo } from './Logo';
import { STORE_INFO, CATEGORIES_DATA } from '../data/storeData';

interface FooterProps {
  onOpenShare: () => void;
  onSelectCategory?: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenShare, onSelectCategory }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Categories', href: '#categories' },
    { name: 'Featured Products', href: '#featured-products' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Store Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Visit Store', href: '#visit-store' },
  ];

  return (
    <footer className="bg-[#174D32] text-white pt-16 pb-8 border-t border-[#113a25] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Identity (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Logo variant="light" size="lg" />

            <p className="text-emerald-100/80 text-xs sm:text-sm leading-relaxed max-w-sm pt-2">
              <strong>AASMAN FRESH SUPERMARKET</strong> is your premier neighborhood supermarket located in S.K. Puri, offering fresh groceries, daily essentials, chilled dairy, personal care, and confectionery under one modern roof.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/10">
                📍 {STORE_INFO.locationIdentifier}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#65B943]/20 text-[#65B943] text-xs font-bold border border-[#65B943]/30">
                ⏰ {STORE_INFO.storeBoardText} (7 AM – 11 PM)
              </span>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#65B943] text-white text-xs font-semibold transition-colors duration-200"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Demo Website</span>
              </button>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#65B943]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-100/80">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:underline transition-colors block py-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#65B943]">
              Store Categories
            </h4>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-emerald-100/80">
              {CATEGORIES_DATA.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#categories"
                    onClick={(e) => {
                      if (onSelectCategory) {
                        e.preventDefault();
                        onSelectCategory(cat.id);
                        document.querySelector('#categories')?.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="hover:text-white transition-colors flex items-center gap-1.5 py-0.5"
                  >
                    <span className="text-[#65B943]">•</span>
                    <span>{cat.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Store Hours & Assistance (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#65B943]">
              Store Hours
            </h4>
            <div className="text-xs text-emerald-100/80 space-y-2">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#65B943] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Daily Service</p>
                  <p>7:00 AM – 11:00 PM</p>
                  <p className="text-[11px] text-[#65B943]">(All 7 Days Open)</p>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-2 border-t border-white/10">
                <MapPin className="w-4 h-4 text-[#65B943] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Location</p>
                  <p>{STORE_INFO.locationIdentifier}</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved. • {STORE_INFO.tagline}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-[11px] bg-white/10 px-2.5 py-1 rounded-md text-emerald-100">
              S.K. PURI • 7 TO 11
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 hover:bg-[#65B943] text-white transition-colors cursor-pointer"
              aria-label="Scroll back to top"
              title="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
