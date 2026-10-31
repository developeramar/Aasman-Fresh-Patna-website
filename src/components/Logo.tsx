import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'dark',
  size = 'md',
  showSubtitle = true,
}) => {
  const isLight = variant === 'light';

  const sizeClasses = {
    sm: {
      cart: 'w-7 h-7',
      title: 'text-lg',
      fresh: 'text-sm',
      sub: 'text-[9px] tracking-widest',
      badge: 'text-[9px] px-1.5 py-0.5',
    },
    md: {
      cart: 'w-9 h-9',
      title: 'text-xl',
      fresh: 'text-base',
      sub: 'text-[10px] tracking-[0.22em]',
      badge: 'text-[10px] px-2 py-0.5',
    },
    lg: {
      cart: 'w-12 h-12',
      title: 'text-2xl sm:text-3xl',
      fresh: 'text-lg sm:text-xl',
      sub: 'text-[11px] sm:text-xs tracking-[0.25em]',
      badge: 'text-xs px-2.5 py-1',
    },
  }[size];

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Icon: Shopping Cart with Sprouting Fresh Leaves */}
      <div className={`relative flex items-center justify-center shrink-0 ${sizeClasses.cart} ${isLight ? 'text-white' : 'text-[#174D32]'}`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Leaves sprouting on top */}
          <path
            d="M21 16C19 11 15 8 13 8C13 11 15 15 19 17C19.5 17.2 20.2 16.8 21 16Z"
            fill="#65B943"
          />
          <path
            d="M27 16C29 11 33 8 35 8C35 11 33 15 29 17C28.5 17.2 27.8 16.8 27 16Z"
            fill="#65B943"
          />
          <path
            d="M24 16C24 12 24 9 24 7C24 10 24 13 24 16Z"
            stroke="#65B943"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Shopping cart body outline */}
          <path
            d="M10 18H38L34 30H14L10 18Z"
            stroke={isLight ? '#FFFFFF' : '#174D32'}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M14 24H34"
            stroke={isLight ? '#FFFFFF' : '#174D32'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Cart Wheels */}
          <circle
            cx="17"
            cy="36"
            r="3.5"
            stroke={isLight ? '#65B943' : '#65B943'}
            strokeWidth="2.8"
            fill="none"
          />
          <circle
            cx="31"
            cy="36"
            r="3.5"
            stroke={isLight ? '#65B943' : '#65B943'}
            strokeWidth="2.8"
            fill="none"
          />
        </svg>
      </div>

      {/* Typography replicating the authentic store board */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-black tracking-tight ${sizeClasses.title} ${
              isLight ? 'text-white' : 'text-[#174D32]'
            }`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            AASMAN
          </span>
          <span
            className={`font-bold tracking-wider text-[#65B943] ${sizeClasses.fresh}`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            FRESH
          </span>
        </div>

        {showSubtitle && (
          <div className="flex items-center gap-2 mt-0.5">
            <span
              className={`font-semibold uppercase text-gray-400 ${
                isLight ? 'text-emerald-200' : 'text-gray-500'
              } ${sizeClasses.sub}`}
            >
              SUPERMARKET
            </span>
            <span
              className={`font-bold rounded ${sizeClasses.badge} ${
                isLight
                  ? 'bg-white/20 text-white'
                  : 'bg-[#174D32]/10 text-[#174D32]'
              }`}
            >
              S.K. PURI
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
