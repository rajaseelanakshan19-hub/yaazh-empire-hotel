import { useState, useEffect } from 'react';
import { Menu, X, Globe, Phone, Mail, UserCheck, LogOut, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { User } from 'firebase/auth';
import { YaazhLogo } from './TamilMotifs';
import { HOTEL_CONTACT } from '../data/hotelData';
import { Language, TranslationPack } from '../i18n/translations';
import { PageId } from '../pages/types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  t: TranslationPack;
  onBookNow: () => void;
  customLogoUrl?: string | null;
  user?: User | null;
  onOpenReservations?: () => void;
  onSignOut?: () => void;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'en', label: 'English' },
];

export function Navbar({
  activePage,
  onNavigate,
  language,
  onLanguageChange,
  theme = 'light',
  onToggleTheme,
  t,
  onBookNow,
  customLogoUrl,
  user,
  onOpenReservations,
  onSignOut,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredPage, setHoveredPage] = useState<PageId | null>(null);

  const navLinks: Array<{ label: string; id: PageId }> = [
    { label: t.nav.home, id: 'home' },
    { label: t.nav.about, id: 'about' },
    { label: t.nav.rooms, id: 'rooms' },
    { label: t.nav.facilities, id: 'facilities' },
    { label: t.nav.gallery, id: 'gallery' },
    { label: t.nav.dining, id: 'dining' },
    { label: t.nav.reviews, id: 'reviews' },
    { label: t.nav.contact, id: 'contact' },
  ];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    setHoveredPage(null);
    onNavigate(page);
  };

  const highlightedPage = hoveredPage ?? activePage;
  const showSolidHeader = isScrolled || activePage !== 'home';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolidHeader
          ? 'bg-[#1A0F0A]/96 backdrop-blur-md border-b border-[#C89D54]/25 shadow-[0_10px_36px_rgba(0,0,0,0.32)]'
          : 'bg-gradient-to-b from-[#170D08]/92 via-[#170D08]/60 to-transparent'
      }`}
    >
      {/* Top 3-Language & Quick Contact Header Strip */}
      <div className="border-b border-[#C89D54]/15 bg-[#120A06]/75 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-[11px] text-[#FAF6F0]/85">
          {/* Quick Contact Info */}
          <div className="hidden sm:flex items-center gap-4 tabular-nums">
            <a
              href={`tel:${HOTEL_CONTACT.phoneHref}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E2C382] transition-colors whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#C89D54]" />
              <span>{HOTEL_CONTACT.phone}</span>
            </a>
            <span className="text-[#C89D54]/35" aria-hidden="true">
              |
            </span>
            <a
              href={`mailto:${HOTEL_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E2C382] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3 h-3 text-[#C89D54]" />
              <span>{HOTEL_CONTACT.email}</span>
            </a>
          </div>

          {/* Guest Account + Theme Mode + 3-Language Switcher */}
          <div className="flex items-center gap-3 ml-auto">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? t.theme.switchToLight : t.theme.switchToDark}
                title={theme === 'dark' ? t.theme.switchToLight : t.theme.switchToDark}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border border-[#C89D54]/30 bg-[#1B100A]/80 text-[11px] font-medium text-[#E2C382] hover:bg-[#C89D54] hover:text-[#170D08] transition-colors cursor-pointer whitespace-nowrap"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3 h-3" />
                ) : (
                  <Moon className="w-3 h-3" />
                )}
                <span>{theme === 'dark' ? t.theme.lightLabel : t.theme.darkLabel}</span>
              </button>
            )}

            {user && (
              <div className="hidden md:flex items-center gap-2.5 px-3 border-x border-[#C89D54]/25">
                <button
                  type="button"
                  onClick={onOpenReservations}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#E2C382] hover:text-[#FAF6F0] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t.auth.myReservations}</span>
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  aria-label={t.auth.signOut}
                  title={t.auth.signOut}
                  className="inline-flex items-center gap-1 text-[11px] text-[#FAF6F0]/70 hover:text-[#E2C382] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{t.auth.signOut}</span>
                </button>
              </div>
            )}

            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Language selection"
            >
              <Globe className="w-3.5 h-3.5 text-[#C89D54] mr-1 shrink-0" />
              {LANGUAGES.map((lang, idx) => {
                const isSelected = language === lang.code;
                return (
                  <div key={lang.code} className="flex items-center">
                    <button
                      type="button"
                      onClick={() => onLanguageChange(lang.code)}
                      aria-pressed={isSelected}
                      className={`relative px-2 py-0.5 text-[11px] font-medium tracking-wide rounded-sm transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? 'text-[#170D08] font-semibold'
                          : 'text-[#FAF6F0]/80 hover:text-[#E2C382]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="header-lang-active"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-gradient-to-r from-[#E2C382] to-[#C89D54] rounded-sm -z-10"
                        />
                      )}
                      {lang.label}
                    </button>
                    {idx < LANGUAGES.length - 1 && (
                      <span className="text-[#C89D54]/35 ml-1.5 select-none" aria-hidden="true">
                        /
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Horizontal Navigation Row */}
      <div
        className={`max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6 transition-all duration-300 ${
          isScrolled ? 'py-2.5' : 'py-3 lg:py-4'
        }`}
      >
        {/* Zone 1: Brand Crest + Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 lg:gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded-sm cursor-pointer text-left"
        >
          <motion.div
            whileHover={{ scale: 1.06, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          >
            <YaazhLogo size="md" customLogoUrl={customLogoUrl} />
          </motion.div>
          <span className="font-serif text-base lg:text-xl font-semibold tracking-[0.14em] text-[#FAF6F0] group-hover:text-[#E2C382] transition-colors duration-300 whitespace-nowrap shrink-0">
            YAAZH EMPIRE
          </span>
        </button>

        {/* Zone 2: Horizontal Navigation Bar with Gliding Gold Underline */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredPage(null)}
          className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 text-[13px] font-medium tracking-[0.04em] text-[#FAF6F0]/90"
        >
          {navLinks.map((link) => {
            const isHighlighted = highlightedPage === link.id;
            const isActive = activePage === link.id;
            return (
              <motion.button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                onMouseEnter={() => setHoveredPage(link.id)}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded-sm cursor-pointer ${
                  isHighlighted || isActive
                    ? 'text-[#E2C382]'
                    : 'text-[#FAF6F0]/86 hover:text-[#E2C382]'
                }`}
              >
                {link.label}
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-gold-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute left-0 right-0 bottom-0 h-[1.75px] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#E2C382] rounded-full shadow-[0_0_8px_rgba(226,195,130,0.45)]"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Zone 3: Shimmer Gold Book Now CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={onBookNow}
            whileHover={{ y: -1.5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="hidden sm:inline-flex relative overflow-hidden items-center justify-center px-4 lg:px-5 py-2.5 text-[11px] lg:text-xs font-semibold tracking-[0.1em] uppercase text-[#1A0F0A] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] rounded-sm shadow-[0_4px_18px_rgba(200,157,84,0.28)] cursor-pointer whitespace-nowrap shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span
              className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <span className="relative z-10">{t.nav.bookNow}</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF6F0] hover:text-[#E2C382] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54] rounded-sm"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Gold Hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#9D7635] via-[#E2C382] to-[#C89D54] pointer-events-none"
        aria-hidden="true"
      />

      {/* Mobile & Tablet Navigation Drawer (< lg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#1A0F0A]/98 backdrop-blur-lg border-t border-[#C89D54]/20 shadow-2xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-[1380px] mx-auto px-6 py-5 flex flex-col gap-1"
            >
              {navLinks.map((link, idx) => {
                const isActive = activePage === link.id;
                return (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                    onClick={() => handleLinkClick(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left py-3 px-2 min-h-[44px] text-base font-medium tracking-wide border-b border-[#C89D54]/10 transition-colors cursor-pointer ${
                      isActive ? 'text-[#E2C382]' : 'text-[#FAF6F0]/90 hover:text-[#E2C382]'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
              <div className="pt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onBookNow();
                  }}
                  className="w-full py-3.5 px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A0F0A] bg-gradient-to-r from-[#E2C382] via-[#C89D54] to-[#B5893F] rounded-sm cursor-pointer"
                >
                  {t.nav.bookNow}
                </button>
                {user && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenReservations?.();
                      }}
                      className="flex-1 py-2.5 px-4 text-xs font-medium text-[#E2C382] border border-[#C89D54]/30 rounded-sm cursor-pointer"
                    >
                      {t.auth.myReservations}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSignOut?.();
                      }}
                      className="py-2.5 px-4 text-xs font-medium text-[#FAF6F0]/80 border border-[#C89D54]/20 rounded-sm cursor-pointer"
                    >
                      {t.auth.signOut}
                    </button>
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
