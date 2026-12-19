import { FacilitiesSection } from '../components/FacilitiesSection';
import { TranslationPack } from '../i18n/translations';

interface FacilitiesPageProps {
  t: TranslationPack['facilities'];
  customLogoUrl?: string | null;
  onReserveTable?: () => void;
  onBookTransfer?: () => void;
  onBookTourGuide?: (placeId?: string) => void;
}

export function FacilitiesPage({
  t,
  customLogoUrl,
  onReserveTable,
  onBookTransfer,
  onBookTourGuide,
}: FacilitiesPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#FAF6F0] dark:bg-[#140B06] transition-colors duration-300">
      <FacilitiesSection
        t={t}
        customLogoUrl={customLogoUrl}
        onReserveTable={onReserveTable}
        onBookTransfer={onBookTransfer}
        onBookTourGuide={onBookTourGuide}
      />
    </div>
  );
}
