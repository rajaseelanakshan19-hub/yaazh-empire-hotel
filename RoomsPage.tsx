import { RoomsSection } from '../components/RoomsSection';
import { FestivalOfferId, RoomItem } from '../data/hotelData';
import { TranslationPack } from '../i18n/translations';

interface RoomsPageProps {
  rooms: RoomItem[];
  t: TranslationPack['rooms'];
  onViewDetails: (room: RoomItem) => void;
  onView360: (room: RoomItem) => void;
  onBookRoom: (room: RoomItem, festivalId?: FestivalOfferId) => void;
  onOpenPhotoManager: () => void;
}

export function RoomsPage({
  rooms,
  t,
  onViewDetails,
  onView360,
  onBookRoom,
  onOpenPhotoManager,
}: RoomsPageProps) {
  return (
    <div className="pt-20 sm:pt-24 bg-[#F4ECE1] dark:bg-[#1B100A] transition-colors duration-300">
      <RoomsSection
        rooms={rooms}
        t={t}
        onViewDetails={onViewDetails}
        onView360={onView360}
        onBookRoom={onBookRoom}
        onOpenPhotoManager={onOpenPhotoManager}
      />
    </div>
  );
}
