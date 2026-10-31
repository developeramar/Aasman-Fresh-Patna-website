import React from 'react';
import { Clock, MapPin, Share2 } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface AnnouncementBarProps {
  onOpenShare: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onOpenShare }) => {
  return (
    <div className="bg-[#174D32] text-white text-xs border-b border-[#113a25] relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: Welcoming Announcement */}
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="inline-block w-2 h-2 rounded-full bg-[#65B943] animate-pulse shrink-0"></span>
          <span className="font-medium tracking-wide text-white/95 text-[11px] sm:text-xs">
            {STORE_INFO.announcement}
          </span>
        </div>

        {/* Right: Key Info & Share Demo Trigger */}
        <div className="flex items-center gap-4 text-[11px] text-emerald-100 shrink-0">
          <div className="hidden md:flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#65B943]" />
            <span>Store Hours: <strong>{STORE_INFO.openingHours}</strong></span>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#65B943]" />
            <span>{STORE_INFO.locationIdentifier}</span>
          </div>

          {/* Share Button */}
          <button
            onClick={onOpenShare}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#65B943] hover:text-white transition-all duration-200 text-white font-medium cursor-pointer"
            title="Share website demo link"
          >
            <Share2 className="w-3 h-3" />
            <span>Share Demo Link</span>
          </button>
        </div>
      </div>
    </div>
  );
};
