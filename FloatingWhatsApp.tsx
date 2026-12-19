import { motion } from 'motion/react';
import { HOTEL_CONTACT } from '../data/hotelData';

interface FloatingWhatsAppProps {
  label: string;
  bookingMessage: string;
}

export function FloatingWhatsApp({ label, bookingMessage }: FloatingWhatsAppProps) {
  const whatsappUrl = `https://wa.me/${HOTEL_CONTACT.whatsapp}?text=${encodeURIComponent(
    bookingMessage
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${HOTEL_CONTACT.whatsappDisplay})`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5 bg-[#1D6B44] hover:bg-[#227D50] text-[#FFFFFF] pl-3.5 pr-4 py-3 rounded-full shadow-[0_12px_30px_rgba(23,13,8,0.38)] border border-[#E2C382]/55 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C382]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/60 animate-whatsapp-pulse"
      />
      {/* Official-Style WhatsApp Emblem SVG */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6 shrink-0"
        aria-hidden="true"
      >
        <path
          d="M16 3C8.82 3 3 8.82 3 16C3 18.42 3.66 20.69 4.82 22.63L3.32 28.18L9.01 26.71C10.89 27.76 13.38 29 16 29C23.18 29 29 23.18 29 16C29 8.82 23.18 3 16 3Z"
          fill="#25D366"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <path
          d="M21.45 18.67C21.15 18.52 19.68 17.8 19.41 17.7C19.14 17.6 18.94 17.55 18.74 17.85C18.54 18.15 17.97 18.82 17.79 19.02C17.62 19.22 17.44 19.25 17.15 19.1C16.85 18.95 15.89 18.64 14.75 17.62C13.86 16.83 13.27 15.85 13.09 15.55C12.92 15.25 13.07 15.09 13.22 14.94C13.36 14.81 13.52 14.59 13.67 14.42C13.82 14.25 13.87 14.12 13.97 13.92C14.07 13.72 14.02 13.55 13.94 13.4C13.87 13.25 13.27 11.78 13.02 11.18C12.78 10.6 12.53 10.68 12.35 10.67C12.18 10.66 11.98 10.66 11.78 10.66C11.58 10.66 11.26 10.74 10.99 11.04C10.72 11.34 9.95 12.06 9.95 13.53C9.95 15 11.02 16.42 11.17 16.62C11.32 16.82 13.27 19.83 16.26 21.12C16.97 21.43 17.53 21.61 17.96 21.75C18.67 21.98 19.32 21.95 19.84 21.87C20.41 21.78 21.6 21.15 21.85 20.45C22.1 19.75 22.1 19.15 22.02 19.02C21.95 18.9 21.75 18.82 21.45 18.67Z"
          fill="#FFFFFF"
        />
      </svg>
      <div className="hidden sm:flex flex-col leading-tight text-left">
        <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[#E2C382]">
          {label}
        </span>
        <span className="text-xs font-medium text-[#FFFFFF] tabular-nums">
          {HOTEL_CONTACT.whatsappDisplay}
        </span>
      </div>
    </motion.a>
  );
}
