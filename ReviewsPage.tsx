import { User } from 'firebase/auth';
import { ReviewsSection } from '../components/ReviewsSection';
import { TranslationPack } from '../i18n/translations';

interface ReviewsPageProps {
  user: User | null;
  t: TranslationPack['reviews'];
}

export function ReviewsPage({ user, t }: ReviewsPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#FAF6F0] dark:bg-[#170D08] transition-colors duration-300">
      <ReviewsSection user={user} t={t} />
    </div>
  );
}
