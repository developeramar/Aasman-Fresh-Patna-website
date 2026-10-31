import React, { useState } from 'react';
import { X, Copy, Check, Share2, MessageCircle, ExternalLink, QrCode } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!isOpen) return null;

  // Use the current URL or the known live preview deployment URL
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://ais-pre-ajvee3ymsdnjkw4ftjsbco-602960251149.asia-southeast1.run.app';
  
  const shareText = `Explore the official website for ${STORE_INFO.name} (${STORE_INFO.locationIdentifier}) – ${STORE_INFO.tagline}. Open 7 AM to 11 PM!`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(currentUrl);
      } else {
        const input = document.createElement('input');
        input.value = currentUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: STORE_INFO.name,
          text: shareText,
          url: currentUrl,
        });
      } catch {
        // user cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${shareText}\n\n👉 View Website: ${currentUrl}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner */}
        <div className="bg-gradient-to-r from-[#174D32] to-[#1e5d3f] p-5 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-[#65B943]/20 text-[#65B943]">
              <Share2 className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-200">
              Share Demo Website
            </span>
          </div>
          <h3 className="text-xl font-bold font-heading">{STORE_INFO.name}</h3>
          <p className="text-xs text-white/80 mt-1">
            Send this website link to anyone to view the live preview on any mobile or computer.
          </p>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Copyable Link Box */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Live Website URL
            </label>
            <div className="flex items-center gap-2 p-2.5 bg-gray-50 rounded-xl border border-gray-200 focus-within:border-[#174D32]">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="w-full text-xs text-gray-800 bg-transparent outline-none truncate font-mono select-all"
              />
              <button
                onClick={handleCopy}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 ${
                  copied
                    ? 'bg-[#174D32] text-white shadow-sm'
                    : 'bg-[#65B943] hover:bg-[#56a337] text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Link
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Sharing Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white font-medium text-xs shadow-sm transition-transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              Send on WhatsApp
            </a>

            <button
              onClick={handleNativeShare}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gray-900 hover:bg-black text-white font-medium text-xs shadow-sm transition-transform active:scale-95"
            >
              <ExternalLink className="w-4 h-4" />
              Share to Apps
            </button>
          </div>

          {/* QR Code Toggle for Instant Mobile Scan */}
          <div className="border-t border-gray-100 pt-3">
            <button
              onClick={() => setShowQr(!showQr)}
              className="w-full flex items-center justify-between text-xs text-gray-600 hover:text-[#174D32] py-1 font-medium transition-colors"
            >
              <span className="flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-[#65B943]" />
                {showQr ? 'Hide QR Code' : 'Scan QR Code on Mobile Phone'}
              </span>
              <span className="text-[11px] text-[#174D32] font-semibold underline">
                {showQr ? 'Close' : 'Show'}
              </span>
            </button>

            {showQr && (
              <div className="mt-3 p-4 bg-gray-50 rounded-xl flex flex-col items-center text-center animate-fade-in border border-gray-200">
                <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 mb-2">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                      currentUrl
                    )}`}
                    alt="Scan website QR code"
                    className="w-36 h-36 object-contain"
                  />
                </div>
                <p className="text-[11px] text-gray-500">
                  Point any phone camera to instantly open Aasman Fresh Supermarket.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Demo link is live & public
          </span>
          <button
            onClick={onClose}
            className="text-xs font-semibold text-gray-700 hover:text-gray-900"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
