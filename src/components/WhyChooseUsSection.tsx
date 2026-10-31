import React from 'react';
import {
  ShoppingBag,
  Store,
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data/storeData';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Store':
        return <Store className="w-6 h-6 text-[#174D32]" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-6 h-6 text-[#174D32]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#174D32]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#174D32]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#174D32]" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-20 bg-gradient-to-b from-[#F6F8F4] to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#174D32]/10 text-[#174D32] text-xs font-bold uppercase tracking-wider mb-3">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#65B943]" />
            The Aasman Fresh Promise
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202720] tracking-tight">
            Why Choose Aasman Fresh?
          </h2>
          <p className="mt-3 text-base text-gray-600">
            We are dedicated to bringing a fresh, organized, and reliable grocery experience to our community in S.K. Puri every single day.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US_DATA.map((feature, idx) => (
            <div
              key={feature.title}
              className="group bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-[#174D32]/30 shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Subtle accent line on top */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#174D32] to-[#65B943] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Icon Circle */}
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 group-hover:bg-[#174D32]/10 flex items-center justify-center mb-5 transition-colors">
                  {getIcon(feature.icon)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#202720] group-hover:text-[#174D32] transition-colors mb-2 font-heading">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                  {feature.description}
                </p>
              </div>

              {/* Bottom Highlight Badge */}
              <div className="pt-4 border-t border-gray-100">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174D32] bg-[#F6F8F4] px-2.5 py-1 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#65B943]" />
                  {feature.highlight}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Key Highlights Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#174D32] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#65B943]/20 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#65B943] mb-1">
              <span>Fresh Choices • Better Living</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-heading">
              Looking for something specific? We&apos;re here 7 to 11.
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-xl">
              Visit our store in S.K. Puri today and experience our spacious aisles, pleasant ambiance, and wide catalog.
            </p>
          </div>

          <a
            href="#visit-store"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#65B943] hover:bg-[#56a337] text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 shrink-0"
          >
            Find Our Location
          </a>
        </div>

      </div>
    </section>
  );
};
