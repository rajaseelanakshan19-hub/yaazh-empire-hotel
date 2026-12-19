import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface YaazhLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  customLogoUrl?: string | null;
}

export function YaazhLogo({ className = '', size = 'md', customLogoUrl }: YaazhLogoProps) {
  const dimensions =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-14 w-14'
        : size === 'xl'
          ? 'h-20 w-20'
          : 'h-10 w-10';

  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="Yaazh Empire Hotel Logo"
        referrerPolicy="no-referrer"
        className={`${dimensions} object-contain shrink-0 rounded-sm ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="yaazhCrownGold" x1="20" y1="52" x2="80" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5D88B" />
          <stop offset="50%" stopColor="#D79B38" />
          <stop offset="100%" stopColor="#B87424" />
        </linearGradient>
        <linearGradient id="yaazhPalmWarm" x1="26" y1="8" x2="74" y2="55" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E49E3D" />
          <stop offset="55%" stopColor="#C46A27" />
          <stop offset="100%" stopColor="#8E2D20" />
        </linearGradient>
      </defs>

      {/* Outer Crimson-Brown Crest Ring (open at top for palm crown) */}
      <path
        d="M22 38 A31 31 0 1 0 78 38"
        stroke="#9A2D24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Inner Gold Accent Ring */}
      <path
        d="M27 40 A26 26 0 1 0 73 40"
        stroke="url(#yaazhCrownGold)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Palmyra Trunk */}
      <path
        d="M48 56 L48.5 34 L51.5 34 L52 56 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="1"
      />
      {/* Palmyra Coconuts / Fruit */}
      <circle cx="47.2" cy="36.2" r="2.2" fill="#D79B38" stroke="#8E2D20" strokeWidth="0.9" />
      <circle cx="52.8" cy="36.2" r="2.2" fill="#D79B38" stroke="#8E2D20" strokeWidth="0.9" />

      {/* Palmyra Fronds Crown */}
      {/* Center vertical frond */}
      <path
        d="M50 31 C47.5 22 47.5 14 50 8 C52.5 14 52.5 22 50 31 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Left upper frond */}
      <path
        d="M49 31 C42 23 36 16 30 13 C36 19 42 25 48 32 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Right upper frond */}
      <path
        d="M51 31 C58 23 64 16 70 13 C64 19 58 25 52 32 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Left mid frond */}
      <path
        d="M48 32 C37 26 26 25 18 29 C27 29 38 30 47 34 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Right mid frond */}
      <path
        d="M52 32 C63 26 74 25 82 29 C73 29 62 30 53 34 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Left drooping frond */}
      <path
        d="M47 34 C38 35 30 41 26 50 C32 43 39 38 47 36 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />
      {/* Right drooping frond */}
      <path
        d="M53 34 C62 35 70 41 74 50 C68 43 61 38 53 36 Z"
        fill="url(#yaazhPalmWarm)"
        stroke="#8E2D20"
        strokeWidth="0.9"
      />

      {/* Royal Crown */}
      <path
        d="M32 76 L26 57 C30 61 34 62 38 56 C41 61 45 61 50 51 C55 61 59 61 62 56 C66 62 70 61 74 57 L68 76 C56 73 44 73 32 76 Z"
        fill="url(#yaazhCrownGold)"
        stroke="#8E2D20"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Crown Base Band */}
      <path
        d="M31 76 C44 73 56 73 69 76 L67.5 82.5 C55.5 79.5 44.5 79.5 32.5 82.5 Z"
        fill="url(#yaazhCrownGold)"
        stroke="#8E2D20"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Crown Jewels */}
      <path d="M50 75.5 L52 78 L50 80.5 L48 78 Z" fill="#8E2D24" />
      <circle cx="39" cy="78.5" r="1.3" fill="#8E2D24" />
      <circle cx="61" cy="78.5" r="1.3" fill="#8E2D24" />
      {/* Crown Tips */}
      <circle cx="25.5" cy="56" r="1.8" fill="#F5D88B" stroke="#8E2D20" strokeWidth="1" />
      <circle cx="38" cy="55" r="1.8" fill="#F5D88B" stroke="#8E2D20" strokeWidth="1" />
      <circle cx="50" cy="49.5" r="2.1" fill="#F5D88B" stroke="#8E2D20" strokeWidth="1" />
      <circle cx="62" cy="55" r="1.8" fill="#F5D88B" stroke="#8E2D20" strokeWidth="1" />
      <circle cx="74.5" cy="56" r="1.8" fill="#F5D88B" stroke="#8E2D20" strokeWidth="1" />

      {/* Pedestal Stem beneath crown */}
      <path
        d="M46 82.5 L54 82.5 L55.5 88.5 L44.5 88.5 Z"
        fill="url(#yaazhCrownGold)"
        stroke="#8E2D20"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeritageDivider({
  tone = 'dark',
  className = '',
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const strokeClass =
    tone === 'light'
      ? 'stroke-[#E2C382]'
      : 'stroke-[#9D7635] dark:stroke-[#E2C382]';
  const lineClass =
    tone === 'light'
      ? 'bg-[#C89D54]/30'
      : 'bg-[#24150E]/15 dark:bg-[#C89D54]/30';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
      <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
        <path
          d="M14 1L18.5 8L14 15L9.5 8L14 1Z"
          className={strokeClass}
          strokeWidth="1.2"
        />
        <circle cx="4" cy="8" r="1.5" className={strokeClass} strokeWidth="1" />
        <circle cx="24" cy="8" r="1.5" className={strokeClass} strokeWidth="1" />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
    </div>
  );
}

interface FallbackImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
}

export function FallbackImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
}: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B1A12] via-[#24150E] to-[#170D08] text-[#E2C382]/80 p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif text-sm tracking-wide text-[#FAF6F0]/80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
