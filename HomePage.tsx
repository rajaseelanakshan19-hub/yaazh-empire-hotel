import { HeroSection } from '../components/HeroSection';
import { CtaBanner } from '../components/CtaBanner';
import { TranslationPack } from '../i18n/translations';
import { PageId } from './types';

interface HomePageProps {
  heroImage: string;
  onBookStay: () => void;
  onNavigate: (page: PageId) => void;
  heroT: TranslationPack['hero'];
  ctaT: TranslationPack['cta'];
}

export function HomePage({
  heroImage,
  onBookStay,
  onNavigate,
  heroT,
  ctaT,
}: HomePageProps) {
  return (
    <>
      <HeroSection
        heroImage={heroImage}
        onBookStay={onBookStay}
        onExploreRooms={() => onNavigate('rooms')}
        onDiscoverAbout={() => onNavigate('about')}
        t={heroT}
      />
      <CtaBanner backgroundImage={heroImage} onBookStay={onBookStay} t={ctaT} />
    </>
  );
}
