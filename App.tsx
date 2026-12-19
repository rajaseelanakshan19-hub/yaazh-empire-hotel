import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, syncUserProfile } from './firebase';
import {
  DEFAULT_IMAGES,
  FestivalOfferId,
  GALLERY_ITEMS,
  ROOMS_DATA,
  RoomItem,
} from './data/hotelData';
import { Language, TRANSLATIONS } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageId } from './pages/types';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { RoomsPage } from './pages/RoomsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { DiningPage } from './pages/DiningPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SignInGate } from './components/SignInGate';
import { GuestBookingsModal } from './components/GuestBookingsModal';
import { Room360ViewerModal } from './components/Room360ViewerModal';
import { CustomCursor } from './components/CustomCursor';
import { YaazhLogo } from './components/TamilMotifs';
import {
  BookingModal,
  CustomMediaState,
  INITIAL_CUSTOM_MEDIA,
  PhotoManagerModal,
  RoomDetailsModal,
} from './components/Modals';

const STORAGE_KEY = 'yaazh_empire_custom_media_v1';
const LANG_STORAGE_KEY = 'yaazh_empire_lang_v1';
const THEME_STORAGE_KEY = 'yaazh_empire_theme_v1';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [reservationsOpen, setReservationsOpen] = useState(false);

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch {
      // ignore
    }
    return 'light';
  });

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (savedLang && (savedLang === 'en' || savedLang === 'ta' || savedLang === 'si')) {
        return savedLang;
      }
    } catch {
      // ignore
    }
    return 'en';
  });

  const [media, setMedia] = useState<CustomMediaState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_CUSTOM_MEDIA, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CUSTOM_MEDIA;
  });

  const [activePage, setActivePage] = useState<PageId>('home');
  const [detailRoom, setDetailRoom] = useState<RoomItem | null>(null);
  const [tourRoom, setTourRoom] = useState<RoomItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRoomId, setBookingRoomId] = useState<string | undefined>(undefined);
  const [bookingMode, setBookingMode] = useState<'stay' | 'dining' | 'transfer' | 'tour'>('stay');
  const [bookingFestival, setBookingFestival] = useState<FestivalOfferId>('none');
  const [bookingTourPlaceId, setBookingTourPlaceId] = useState<string | undefined>(undefined);
  const [photoManagerOpen, setPhotoManagerOpen] = useState(false);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
      if (user) {
        syncUserProfile(user).catch(() => {
          // structured error logged in firebase.ts
        });
      }
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(media));
    } catch {
      // ignore storage quota errors
    }
  }, [media]);

  const activeRooms = useMemo(
    () =>
      ROOMS_DATA.map((room) => ({
        ...room,
        image: media.rooms[room.id] || room.image,
      })),
    [media.rooms]
  );

  const activeGallery = useMemo(
    () =>
      GALLERY_ITEMS.map((item) => {
        if (item.id === 'g-courtyard-twilight') return { ...item, image: media.hero };
        if (item.id === 'g-heritage-lounge') return { ...item, image: media.about };
        if (item.id === 'g-dining-feast') return { ...item, image: media.dining };
        if (item.id === 'g-royal-suite')
          return {
            ...item,
            image: media.rooms['royal-heritage-suite'] || DEFAULT_IMAGES.royalSuite,
          };
        if (item.id === 'g-deluxe-terrace')
          return {
            ...item,
            image: media.rooms['deluxe-courtyard-room'] || DEFAULT_IMAGES.deluxeCourtyard,
          };
        if (item.id === 'g-premier-suite')
          return {
            ...item,
            image:
              media.rooms['premier-executive-suite'] || DEFAULT_IMAGES.premierExecutive,
          };
        return item;
      }),
    [media]
  );

  const openStayBooking = (room?: RoomItem, festivalId: FestivalOfferId = 'none') => {
    setBookingMode('stay');
    setBookingRoomId(room ? room.id : activeRooms[0]?.id);
    setBookingFestival(festivalId);
    setBookingOpen(true);
  };

  const openDiningBooking = () => {
    setBookingMode('dining');
    setBookingOpen(true);
  };

  const openTransferBooking = () => {
    setBookingMode('transfer');
    setBookingOpen(true);
  };

  const openTourBooking = (placeId?: string) => {
    setBookingMode('tour');
    setBookingTourPlaceId(placeId);
    setBookingOpen(true);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#170D08] text-[#E2C382] flex flex-col items-center justify-center gap-4 p-6">
        <YaazhLogo size="xl" customLogoUrl={media.logo} />
        <p className="font-serif text-xl tracking-[0.18em] uppercase text-[#FAF6F0]/85">
          Yaazh Empire Hotel
        </p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <>
        <CustomCursor />
        <SignInGate
          backgroundImage={media.hero}
          customLogoUrl={media.logo}
          language={language}
          onLanguageChange={setLanguage}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          themeT={t.theme}
          t={t.auth}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] dark:bg-[#120A06] text-[#24150E] dark:text-[#FAF6F0] transition-colors duration-300 overflow-x-clip">
      <CustomCursor />
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
        customLogoUrl={media.logo}
        onBookNow={() => openStayBooking()}
        user={currentUser}
        onOpenReservations={() => setReservationsOpen(true)}
        onSignOut={() => signOut(auth)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                heroImage={media.hero}
                onBookStay={() => openStayBooking()}
                onNavigate={navigateTo}
                heroT={t.hero}
                ctaT={t.cta}
              />
            )}
            {activePage === 'about' && (
              <AboutPage aboutImage={media.about} t={t.about} />
            )}
            {activePage === 'rooms' && (
              <RoomsPage
                rooms={activeRooms}
                t={t.rooms}
                onViewDetails={(room) => setDetailRoom(room)}
                onView360={(room) => setTourRoom(room)}
                onBookRoom={(room, festivalId) => openStayBooking(room, festivalId)}
                onOpenPhotoManager={() => setPhotoManagerOpen(true)}
              />
            )}
            {activePage === 'facilities' && (
              <FacilitiesPage
                t={t.facilities}
                customLogoUrl={media.logo}
                onReserveTable={openDiningBooking}
                onBookTransfer={openTransferBooking}
                onBookTourGuide={openTourBooking}
              />
            )}
            {activePage === 'gallery' && (
              <GalleryPage items={activeGallery} t={t.gallery} />
            )}
            {activePage === 'dining' && (
              <DiningPage
                diningImage={media.dining}
                onReserveTable={openDiningBooking}
                t={t.dining}
              />
            )}
            {activePage === 'reviews' && (
              <ReviewsPage user={currentUser} t={t.reviews} />
            )}
            {activePage === 'contact' && (
              <ContactPage t={t.contact} bookingMessage={t.whatsapp.bookingMessage} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        activePage={activePage}
        onNavigate={navigateTo}
        customLogoUrl={media.logo}
        onBookNow={() => openStayBooking()}
        t={t}
      />

      <FloatingWhatsApp
        label={t.whatsapp.floatingLabel}
        bookingMessage={t.whatsapp.bookingMessage}
      />

      <RoomDetailsModal
        room={detailRoom}
        onClose={() => setDetailRoom(null)}
        onView360={(room) => setTourRoom(room)}
        onBookRoom={(room) => openStayBooking(room)}
      />

      <Room360ViewerModal
        room={tourRoom}
        rooms={activeRooms}
        t={t.rooms}
        onSelectRoom={(room) => setTourRoom(room)}
        onClose={() => setTourRoom(null)}
        onBookRoom={(room) => openStayBooking(room)}
      />

      <BookingModal
        key={`${bookingMode}-${bookingRoomId || 'default'}-${bookingFestival}-${bookingTourPlaceId || 'default'}-${bookingOpen}`}
        isOpen={bookingOpen}
        rooms={activeRooms}
        initialRoomId={bookingRoomId}
        initialMode={bookingMode}
        initialFestival={bookingFestival}
        initialTourPlaceId={bookingTourPlaceId}
        user={currentUser}
        onClose={() => setBookingOpen(false)}
      />

      <GuestBookingsModal
        isOpen={reservationsOpen}
        user={currentUser}
        t={t.auth}
        onClose={() => setReservationsOpen(false)}
        onBookNew={() => openStayBooking()}
      />

      <PhotoManagerModal
        isOpen={photoManagerOpen}
        media={media}
        rooms={activeRooms}
        onUpdateMedia={setMedia}
        onResetMedia={() => {
          setMedia(INITIAL_CUSTOM_MEDIA);
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
        }}
        onClose={() => setPhotoManagerOpen(false)}
      />
    </div>
  );
}
