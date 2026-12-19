import { DiningSection } from '../components/DiningSection';
import { TranslationPack } from '../i18n/translations';

interface DiningPageProps {
  diningImage: string;
  onReserveTable: () => void;
  t: TranslationPack['dining'];
}

export function DiningPage({ diningImage, onReserveTable, t }: DiningPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#24150E]">
      <DiningSection diningImage={diningImage} onReserveTable={onReserveTable} t={t} />
    </div>
  );
}
