import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  Menu,
  X,
  Phone,
  Clock,
  Sparkles,
  Share2,
} from 'lucide-react';
import { Logo } from './Logo';
import { STORE_INFO, CATEGORIES_DATA, FEATURED_PRODUCTS_DATA } from '../data/storeData';

interface NavbarProps {
  onOpenShare: () => void;
  onSelectCategory?: (categoryId: string) => void;
  onSelectProduct?: (productId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenShare,
  onSelectCategory,
  onSelectProduct,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search suggestions when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Quick suggestions for demo search
  const filteredProducts = searchQuery.trim()
    ? FEATURED_PRODUCTS_DATA.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : FEATURED_PRODUCTS_DATA.slice(0, 5);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Categories', href: '#categories' },
    { name: 'Featured Products', href: '#featured-products' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Store Gallery', href: '#gallery' },
    { name: 'About Us', href: '#about-us' },
    { name: 'Visit Store', href: '#visit-store' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSearchItem = (prodId: string, categoryName: string) => {
    setIsSearchFocused(false);
    setSearchQuery('');
    if (onSelectProduct) {
      onSelectProduct(prodId);
    }
    const cat = CATEGORIES_DATA.find((c) => c.name === categoryName);
    if (cat && onSelectCategory) {
      onSelectCategory(cat.id);
    }
    const el = document.querySelector('#featured-products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5'
          : 'bg-white shadow-sm py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center shrink-0 group transition-transform active:scale-98"
          >
            <Logo size={isScrolled ? 'sm' : 'md'} />
          </a>

          {/* Search Bar (Visual Demo with Interactive Suggestion Dropdown) */}
          <div
            ref={searchContainerRef}
            className="relative hidden md:block flex-1 max-w-xs lg:max-w-md mx-2"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search fresh groceries, body wash, snacks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full pl-9 pr-8 py-2 text-xs bg-gray-50 hover:bg-gray-100/80 focus:bg-white text-gray-800 placeholder-gray-400 rounded-full border border-gray-200 focus:border-[#174D32] focus:ring-2 focus:ring-[#174D32]/10 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Interactive Search Suggestions Dropdown */}
            {isSearchFocused && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-fade-in divide-y divide-gray-50">
                <div className="p-3 bg-[#F6F8F4] flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span className="flex items-center gap-1 text-[#174D32] font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-[#65B943]" />
                    {searchQuery ? 'Matching In-Store Items' : 'Popular In-Store Products'}
                  </span>
                  <span className="text-[10px] text-gray-400">Available In Store</span>
                </div>

                <div className="max-h-64 overflow-y-auto p-1">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((prod) => (
                      <button
                        key={prod.id}
                        onClick={() => handleSelectSearchItem(prod.id, prod.category)}
                        className="w-full flex items-center gap-3 p-2 hover:bg-emerald-50/60 rounded-xl transition-colors text-left group"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-100 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 group-hover:text-[#174D32] truncate">
                            {prod.name}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-500">
                            <span>{prod.category}</span>
                            <span>•</span>
                            <span className="text-emerald-700 font-medium">{prod.shelfLocation}</span>
                          </div>
                        </div>
                        <span className="text-[10px] font-semibold text-[#174D32] bg-emerald-100/60 px-2 py-0.5 rounded-full shrink-0">
                          View
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No matching items found for &quot;{searchQuery}&quot;. Visit us at S.K. Puri to explore full stock!
                    </div>
                  )}
                </div>

                <div className="p-2.5 bg-gray-50 text-[11px] text-gray-500 flex items-center justify-between">
                  <span>Store timing: <strong>7 AM to 11 PM</strong></span>
                  <button
                    onClick={() => {
                      setIsSearchFocused(false);
                      handleNavClick('#categories');
                    }}
                    className="text-[#174D32] font-semibold hover:underline"
                  >
                    View All Categories →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-xs font-semibold tracking-wide text-gray-700 hover:text-[#174D32] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#65B943] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            {/* Share Demo Button */}
            <button
              onClick={onOpenShare}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 text-gray-700 hover:text-[#174D32] hover:border-[#65B943] hover:bg-emerald-50/50 text-xs font-semibold transition-all cursor-pointer"
              title="Share demo link"
            >
              <Share2 className="w-3.5 h-3.5 text-[#65B943]" />
              <span className="hidden md:inline">Share</span>
            </button>

            {/* Visit Store Button */}
            <button
              onClick={() => handleNavClick('#visit-store')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#174D32] hover:bg-[#0f3622] text-white text-xs font-bold shadow-sm hover:shadow transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#65B943]" />
              <span>Visit Store</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-gray-700 hover:text-[#174D32] hover:bg-gray-100 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Search groceries, body wash, biscuits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full pl-9 pr-8 py-2 text-xs bg-gray-50 text-gray-800 placeholder-gray-400 rounded-full border border-gray-200 focus:border-[#174D32] focus:bg-white outline-none"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-auto bg-white border-b border-gray-200 shadow-2xl px-6 py-6 animate-fade-in max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-4">
            <div className="pb-3 border-b border-gray-100 flex items-center justify-between">
              <div>
                <p className="font-bold text-sm text-[#174D32]">{STORE_INFO.name}</p>
                <p className="text-xs text-gray-500">S.K. PURI • {STORE_INFO.storeBoardText}</p>
              </div>
              <button
                onClick={onOpenShare}
                className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-[#174D32]"
              >
                <Share2 className="w-3.5 h-3.5 text-[#65B943]" />
                Share
              </button>
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:text-[#174D32] hover:bg-emerald-50/60 transition-colors flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-gray-300">→</span>
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-gray-100 flex flex-col gap-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#65B943]" />
                <span>Open: 7:00 AM – 11:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#65B943]" />
                <span>Location: S.K. PURI</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
