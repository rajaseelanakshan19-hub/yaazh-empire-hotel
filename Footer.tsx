import { Mail, Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';
import { YaazhLogo } from './TamilMotifs';
import { TranslationPack } from '../i18n/translations';
import { PageId } from '../pages/types';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  customLogoUrl?: string | null;
  onBookNow: () => void;
  t: TranslationPack;
}

export function Footer({
  activePage,
  onNavigate,
  customLogoUrl,
  onBookNow,
  t,
}: FooterProps) {
  const footerLinks: Array<{ label: string; id: PageId }> = [
    { label: t.nav.home, id: 'home' },
    { label: t.nav.about, id: 'about' },
    { label: t.nav.rooms, id: 'rooms' },
    { label: t.nav.facilities, id: 'facilities' },
    { label: t.nav.gallery, id: 'gallery' },
    { label: t.nav.dining, id: 'dining' },
    { label: t.nav.reviews, id: 'reviews' },
    { label: t.nav.contact, id: 'contact' },
  ];

  return (
    <footer className="bg-[#170D08] text-[#FAF6F0] border-t border-[#C89D54]/25">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3.5 group text-left cursor-pointer"
            >
              <YaazhLogo size="lg" customLogoUrl={customLogoUrl} />
              <div>
                <span className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#E2C382] block">
                  YAAZH EMPIRE
                </span>
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#FAF6F0]/70 block mt-0.5">
                  Hotel · Jaffna, Sri Lanka
                </span>
              </div>
            </button>

            <p className="text-sm text-[#FAF6F0]/75 leading-relaxed max-w-sm">
              {t.footer.tagline}
            </p>

            <button
              type="button"
              onClick={onBookNow}
              className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#170D08] bg-gradient-to-r from-[#E2C382] to-[#C89D54] hover:from-[#ECCF96] hover:to-[#C89D54] rounded-sm transition-all cursor-pointer whitespace-nowrap"
            >
              {t.footer.bookStay}
            </button>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C382] mb-5">
              {t.footer.explore}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(link.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#E2C382] font-medium'
                          : 'text-[#FAF6F0]/78 hover:text-[#E2C382]'
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C382] mb-5">
              {t.footer.reservationsAddress}
            </h3>
            <div className="space-y-3.5 text-sm text-[#FAF6F0]/78">
              <div className="group flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C89D54] group-hover:text-[#E2C382] shrink-0 mt-1 contact-icon-interactive" />
                <span>
                  {HOTEL_CONTACT.addressLine1}, {HOTEL_CONTACT.addressLine2}
                </span>
              </div>
              <div className="group flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C89D54] group-hover:text-[#E2C382] shrink-0 contact-icon-interactive" />
                <a
                  href={`tel:${HOTEL_CONTACT.phoneHref}`}
                  className="hover:text-[#E2C382] transition-colors tabular-nums"
                >
                  {HOTEL_CONTACT.phone}
                </a>
              </div>
              <div className="group flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C89D54] group-hover:text-[#E2C382] shrink-0 contact-icon-interactive" />
                <a
                  href={`https://wa.me/${HOTEL_CONTACT.whatsapp}?text=${encodeURIComponent(
                    t.whatsapp.bookingMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2C382] transition-colors tabular-nums"
                >
                  WhatsApp: {HOTEL_CONTACT.whatsappDisplay}
                </a>
              </div>
              <div className="group flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C89D54] group-hover:text-[#E2C382] shrink-0 contact-icon-interactive" />
                <a
                  href={`mailto:${HOTEL_CONTACT.email}`}
                  className="hover:text-[#E2C382] transition-colors"
                >
                  {HOTEL_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-7 border-t border-[#C89D54]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/60">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <p className="text-[#E2C382]/75 tracking-wide">
              {t.footer.quarter}
            </p>
            <button
              type="button"
              onClick={() => {
                const prefersReducedMotion =
                  typeof window !== 'undefined' &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({
                  top: 0,
                  behavior: prefersReducedMotion ? 'auto' : 'smooth',
                });
              }}
              aria-label={t.footer.backToTop}
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#C89D54]/30 hover:border-[#E2C382]/60 text-[11px] font-medium tracking-[0.12em] uppercase text-[#E2C382]/85 hover:text-[#E2C382] transition-colors cursor-pointer"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5 back-to-top-arrow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
