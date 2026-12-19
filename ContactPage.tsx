import { ContactSection } from '../components/ContactSection';
import { TranslationPack } from '../i18n/translations';

interface ContactPageProps {
  t: TranslationPack['contact'];
  bookingMessage: string;
}

export function ContactPage({ t, bookingMessage }: ContactPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#FAF6F0] dark:bg-[#170D08] transition-colors duration-300">
      <ContactSection t={t} bookingMessage={bookingMessage} />
    </div>
  );
}
