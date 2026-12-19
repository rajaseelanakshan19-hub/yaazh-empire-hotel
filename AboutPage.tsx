import { AboutSection } from '../components/AboutSection';
import { TranslationPack } from '../i18n/translations';

interface AboutPageProps {
  aboutImage: string;
  t: TranslationPack['about'];
}

export function AboutPage({ aboutImage, t }: AboutPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#FAF6F0] dark:bg-[#170D08] transition-colors duration-300">
      <AboutSection aboutImage={aboutImage} t={t} />
    </div>
  );
}
