import { GallerySection } from '../components/GallerySection';
import { GalleryItem } from '../data/hotelData';
import { TranslationPack } from '../i18n/translations';

interface GalleryPageProps {
  items: GalleryItem[];
  t: TranslationPack['gallery'];
}

export function GalleryPage({ items, t }: GalleryPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#F4ECE1] dark:bg-[#1B100A] transition-colors duration-300">
      <GallerySection items={items} t={t} />
    </div>
  );
}
