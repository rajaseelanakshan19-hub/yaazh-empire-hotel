export interface RoomHotspot {
  id: string;
  label: string;
  detail: string;
  yawDeg: number;
  pitchDeg: number;
}

export interface RoomItem {
  id: string;
  name: string;
  tagline: string;
  category: 'suite' | 'deluxe';
  maxGuests: number;
  outdoorType: 'balcony' | 'terrace' | 'horizon';
  description: string;
  fullDescription: string;
  image: string;
  priceUsd: number;
  priceLkr: number;
  sizeSqm: number;
  capacity: string;
  bedType: string;
  view: string;
  facilities: string[];
  highlights: string[];
  hotspots: RoomHotspot[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Suites' | 'Dining' | 'Grounds';
  caption: string;
  image: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface DiningCourse {
  id: string;
  tabLabel: string;
  title: string;
  hours: string;
  description: string;
  dishes: {
    name: string;
    detail: string;
    origin: string;
  }[];
}

export const DEFAULT_IMAGES = {
  hero: '/src/assets/images/hero_yaazh_hotel_1797293885880.jpg',
  about: '/src/assets/images/about_courtyard_lounge_1797293886331.jpg',
  royalSuite: '/src/assets/images/room_royal_suite_1797293886738.jpg',
  deluxeCourtyard: '/src/assets/images/room_deluxe_villa_1797293887437.jpg',
  premierExecutive: '/src/assets/images/room_premier_king_1797293887903.jpg',
  dining: '/src/assets/images/dining_jaffna_feast_1797293888718.jpg',
  amuthasurabiHall: '/src/assets/images/amuthasurabi_restaurant_hall_1797306787973.jpg',
  amuthasurabiTerrace: '/src/assets/images/amuthasurabi_terrace_dining_1797306787427.jpg',
  valetParking: '/src/assets/images/hotel_valet_parking_1797306787025.jpg',
  fitnessGym: '/src/assets/images/hotel_fitness_gym_1797306787086.jpg',
  swimmingPool: '/src/assets/images/hotel_swimming_pool_1797306788037.jpg',
  airportTransferVan: '/src/assets/images/airport_transfer_van_1797571369023.jpg',
  airportTransferCar: '/src/assets/images/airport_transfer_car_1797571370022.jpg',
  airportTransferDriver: '/src/assets/images/airport_transfer_driver_1797571369741.jpg',
  nallurKovil: '/src/assets/images/jaffna_nallur_kovil_1797602899211.jpg',
  vallipuramKovil: '/src/assets/images/jaffna_vallipuram_kovil_1797602896595.jpg',
  keerimalaiKovil: '/src/assets/images/jaffna_keerimalai_kovil_1797602902357.jpg',
  nainativuKovil: '/src/assets/images/jaffna_nainativu_kovil_1797602900912.jpg',
  jaffnaFort: '/src/assets/images/jaffna_dutch_fort_1797602901636.jpg',
  jaffnaLibrary: '/src/assets/images/jaffna_public_library_1797602900866.jpg',
};

export const ROOMS_DATA: RoomItem[] = [
  {
    id: 'royal-heritage-suite',
    name: 'Royal Heritage Suite',
    tagline: 'Carved Teak & Brass Sanctuary',
    category: 'suite',
    maxGuests: 3,
    outdoorType: 'balcony',
    description:
      'Hand-carved four-poster royal teak bed, private palmyra balcony, and bespoke Tamil brasswork in serene 5-star comfort.',
    fullDescription:
      'Inspired by the grand residences of classical Jaffna, the Royal Heritage Suite pairs hand-carved Sri Lankan teakwood craftsmanship with refined modern comfort. Step onto your private limestone balcony overlooking the lotus courtyard as morning light filters through woven linen drapes.',
    image: DEFAULT_IMAGES.royalSuite,
    priceUsd: 260,
    priceLkr: 78000,
    sizeSqm: 72,
    capacity: '2 Adults · 1 Child',
    bedType: 'King Four-Poster Canopy',
    view: 'Lotus Courtyard & Palmyra Palms',
    facilities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Private Balcony',
      '24h Room Service',
      'Rain Shower & Soaking Tub',
      'Ceylon Tea Bar',
    ],
    highlights: [
      'Hand-carved Tamil geometric teak headboard crafted by northern artisans',
      'Dedicated butler pantry with artisanal Jaffna palmyra & Ceylon tea service',
      'Sound-insulated timber shutters with black-out silk drapery',
      'Complimentary evening turndown with jasmine blossom fragrance',
    ],
    hotspots: [
      {
        id: 'hs-royal-canopy',
        label: 'Royal Teak Four-Poster Bed',
        detail: 'Hand-carved Jaffna teakwood frame dressed in 400-thread-count ivory organic cotton.',
        yawDeg: 0,
        pitchDeg: -2,
      },
      {
        id: 'hs-royal-balcony',
        label: 'Private Courtyard Balcony',
        detail: 'Limestone balustrade overlooking our lotus reflecting pool and palmyra palms.',
        yawDeg: 85,
        pitchDeg: 2,
      },
      {
        id: 'hs-royal-pantry',
        label: 'Butler Tea & Brass Pantry',
        detail: 'Freshly brewed Ceylon silver tips tea, Jaffna coffee, and hammered brass service.',
        yawDeg: 180,
        pitchDeg: -4,
      },
      {
        id: 'hs-royal-bath',
        label: 'Soaking Tub & Rain Shower',
        detail: 'Spacious stone sanctuary with monsoon rain shower and botanical bath infusions.',
        yawDeg: 270,
        pitchDeg: -3,
      },
    ],
  },
  {
    id: 'deluxe-courtyard-room',
    name: 'Deluxe Courtyard Room',
    tagline: 'Private Tropical Garden Terrace',
    category: 'deluxe',
    maxGuests: 2,
    outdoorType: 'terrace',
    description:
      'Sunlit walnut interiors opening directly onto a lush private garden terrace with warm brass accents and crisp ivory linens.',
    fullDescription:
      'Designed for tranquil northern mornings, the Deluxe Courtyard Room blurs the boundary between tailored indoor luxury and a secluded tropical garden terrace. Warm timber tones, plush bouclé lounge seating, and quiet climate control create an effortless retreat.',
    image: DEFAULT_IMAGES.deluxeCourtyard,
    priceUsd: 175,
    priceLkr: 52500,
    sizeSqm: 48,
    capacity: '2 Adults',
    bedType: 'Plush King Bed',
    view: 'Private Tropical Fern Terrace',
    facilities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Garden Terrace',
      'Room Service',
      'Walk-in Rain Shower',
      'Smart TV',
    ],
    highlights: [
      'Floor-to-ceiling sliding glass opening to a shaded private terrace',
      'Tailored bouclé reading chairs and handcrafted brass lighting',
      'Organic cotton 400-thread-count bedding and pillow menu',
      'Direct garden walkway access to the reflection pool and lounge',
    ],
    hotspots: [
      {
        id: 'hs-deluxe-bed',
        label: 'Walnut & Ivory King Retreat',
        detail: 'Restful plush king mattress with bespoke pillow menu and warm cove lighting.',
        yawDeg: 0,
        pitchDeg: -3,
      },
      {
        id: 'hs-deluxe-terrace',
        label: 'Secluded Tropical Terrace',
        detail: 'Floor-to-ceiling glass opening directly onto fragrant jasmine and fern gardens.',
        yawDeg: 95,
        pitchDeg: 1,
      },
      {
        id: 'hs-deluxe-lounge',
        label: 'Bouclé Reading Corner',
        detail: 'Handcrafted brass floor lamp beside tailored cream lounge seating.',
        yawDeg: 185,
        pitchDeg: -4,
      },
      {
        id: 'hs-deluxe-shower',
        label: 'Walk-in Rain Shower',
        detail: 'Monsoon rainfall shower finished in warm travertine and brushed gold fixtures.',
        yawDeg: 275,
        pitchDeg: -2,
      },
    ],
  },
  {
    id: 'premier-executive-suite',
    name: 'Premier Executive Suite',
    tagline: 'Contemporary Espresso & Gold Elegance',
    category: 'suite',
    maxGuests: 3,
    outdoorType: 'horizon',
    description:
      'Refined royal brown wood paneling, bespoke brass desk, and elevated horizon views tailored for discerning travelers.',
    fullDescription:
      'For extended Jaffna retreats and executive stays, the Premier Executive Suite offers spacious separation between sleep and study. Deep espresso wood paneling, warm cove lighting, and a generous marble bath deliver understated contemporary opulence.',
    image: DEFAULT_IMAGES.premierExecutive,
    priceUsd: 215,
    priceLkr: 64500,
    sizeSqm: 58,
    capacity: '2 Adults · 1 Child',
    bedType: 'Signature King Bed',
    view: 'Jaffna Town & Temple Horizon',
    facilities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Executive Study Desk',
      '24h Room Service',
      'Espresso & Tea Bar',
      'Valet Parking',
    ],
    highlights: [
      'Dedicated dark-wood executive workspace with brushed brass reading lamp',
      'Warm recessed architectural cove lighting with mood dimming',
      'Walk-in dressing alcove with solid brass wardrobe hardware',
      'Priority reservation at Yaazh Imperial Dining Room',
    ],
    hotspots: [
      {
        id: 'hs-exec-bed',
        label: 'Espresso & Gold Signature Bed',
        detail: 'Set against warm backlit walnut paneling with curated sound insulation.',
        yawDeg: 0,
        pitchDeg: -2,
      },
      {
        id: 'hs-exec-desk',
        label: 'Bespoke Executive Study',
        detail: 'Private timber work desk with fiber-optic Wi-Fi and solid brass task lighting.',
        yawDeg: 85,
        pitchDeg: -4,
      },
      {
        id: 'hs-exec-horizon',
        label: 'Nallur Temple Horizon View',
        detail: 'Elevated panoramic windows framing Jaffna rooftops and golden dusk skies.',
        yawDeg: 180,
        pitchDeg: 3,
      },
      {
        id: 'hs-exec-dressing',
        label: 'Walk-In Dressing & Espresso Bar',
        detail: 'Spacious wardrobe alcove paired with artisan espresso and Ceylon tea service.',
        yawDeg: 270,
        pitchDeg: -3,
      },
    ],
  },
];

export interface FacilityPhoto {
  url: string;
  title: string;
  caption: string;
}

export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  hours: string;
  description: string;
  highlights: string[];
  photos: FacilityPhoto[];
  showHotelLogo?: boolean;
  isDiningVenue?: boolean;
  isTransferService?: boolean;
  isTourService?: boolean;
}

export interface JaffnaTourGuide {
  id: string;
  name: string;
  initials: string;
  title: string;
  experienceYears: number;
  languages: string[];
  specialty: string;
  bio: string;
  feeUsd: number;
  feeLkr: number;
}

export interface JaffnaTourPlace {
  id: string;
  name: string;
  location: string;
  distanceFromHotel: string;
  duration: string;
  description: string;
  image: string;
  guide: JaffnaTourGuide;
}

export const JAFFNA_TOUR_PLACES: JaffnaTourPlace[] = [
  {
    id: 'nallur-kovil',
    name: 'Nallur Kandaswamy Kovil',
    location: 'Nallur Heritage Quarter, Jaffna',
    distanceFromHotel: '2 min walk (0.3 km)',
    duration: '2 Hours',
    description:
      'One of Sri Lanka’s most revered Hindu shrines, famous for its towering golden-ochre Dravidian gopuram, brass-arched sanctum, and timeless morning and evening pooja rituals.',
    image: DEFAULT_IMAGES.nallurKovil,
    guide: {
      id: 'guide-sivakumar',
      name: 'Sivakumar Selvarajah',
      initials: 'SS',
      title: 'Senior Temple & Heritage Historian',
      experienceYears: 14,
      languages: ['Tamil', 'English', 'Sinhala'],
      specialty: 'Chola Temple Architecture & Nallur Ritual Traditions',
      bio: 'Born beside Temple Road, Sivakumar shares vivid insights on Nallur’s 10th-century origins, gopuram iconography, and traditional dress etiquette.',
      feeUsd: 35,
      feeLkr: 10500,
    },
  },
  {
    id: 'vallipuram-kovil',
    name: 'Vallipuram Aalvar Kovil',
    location: 'Thunnalai, Point Pedro Coast',
    distanceFromHotel: '35 min drive (28 km)',
    duration: '3 Hours',
    description:
      'An ancient coastal Vaishnavite sanctuary set amid windswept golden sand dunes and palmyra groves near Point Pedro, celebrated for centuries-old archaeological inscriptions.',
    image: DEFAULT_IMAGES.vallipuramKovil,
    guide: {
      id: 'guide-priyadharshini',
      name: 'Priyadharshini Navaratnam',
      initials: 'PN',
      title: 'Northern Coastal & Archaeological Guide',
      experienceYears: 9,
      languages: ['Tamil', 'English'],
      specialty: 'Vallipuram Gold-Plate Epigraphy & Vadamarachchi Coast',
      bio: 'An archaeologist and storyteller who pairs quiet coastal temple visits with panoramic walks through northern sand dunes and Point Pedro lighthouse.',
      feeUsd: 45,
      feeLkr: 13500,
    },
  },
  {
    id: 'keerimalai-kovil',
    name: 'Keerimalai Naguleswaram Kovil',
    location: 'Keerimalai & Tellippalai Coast',
    distanceFromHotel: '30 min drive (22 km)',
    duration: '3.5 Hours',
    description:
      'Historic hilltop Shiva shrine overlooking the turquoise Indian Ocean alongside the famous Keerimalai sacred natural mineral freshwater springs.',
    image: DEFAULT_IMAGES.keerimalaiKovil,
    guide: {
      id: 'guide-mahendran',
      name: 'Mahendran Thambiah',
      initials: 'MT',
      title: 'Saivite Heritage & Sacred Springs Specialist',
      experienceYears: 12,
      languages: ['Tamil', 'English', 'French'],
      specialty: 'Naguleswaram Legends & Keerimalai Mineral Springs',
      bio: 'Fluent in Tamil, English, and French, Mahendran curates serene coastal excursions combining temple lore with the sacred ocean-edge stone bathing pools.',
      feeUsd: 45,
      feeLkr: 13500,
    },
  },
  {
    id: 'nainativu-kovil',
    name: 'Nainativu Nagapooshani Amman Kovil',
    location: 'Nainativu Island (via Kurikadduwan Pier)',
    distanceFromHotel: '1 hr (Drive + Island Ferry)',
    duration: '5 Hours',
    description:
      'Sacred Shakti Peetha island temple across the turquoise Palk Bay lagoon, welcoming pilgrims via wooden boat piers beneath its vibrant sculpted gopurams.',
    image: DEFAULT_IMAGES.nainativuKovil,
    guide: {
      id: 'guide-nithyanandan',
      name: 'Nithyanandan Balakrishnan',
      initials: 'NB',
      title: 'Island Lagoon & Excursion Guide',
      experienceYears: 11,
      languages: ['Tamil', 'English', 'Sinhala'],
      specialty: 'Lagoon Causeway Route, Ferry Coordination & Island Shrines',
      bio: 'Manages seamless pier transfers from Kurikadduwan jetty and guides guests through Nainativu’s revered Amman shrine and adjacent island heritage sites.',
      feeUsd: 65,
      feeLkr: 19500,
    },
  },
  {
    id: 'jaffna-fort',
    name: 'Jaffna Fort',
    location: 'Jaffna Lagoon Waterfront',
    distanceFromHotel: '10 min drive (3.5 km)',
    duration: '2.5 Hours',
    description:
      'Monumental 17th-century Dutch colonial star fortress built of coral stone along the Jaffna lagoon, featuring historic ramparts, stone moat lawns, and sunset sea breezes.',
    image: DEFAULT_IMAGES.jaffnaFort,
    guide: {
      id: 'guide-anantharajan',
      name: 'Anantharajan Kugathasan',
      initials: 'AK',
      title: 'Colonial & Maritime Fortress Historian',
      experienceYears: 16,
      languages: ['English', 'Tamil'],
      specialty: 'Portuguese-Dutch Bastion Architecture & Maritime Trade',
      bio: 'Brings 16 years of archival research to every sunset bastion walk, revealing hidden coral-stone casemates, Governor’s residence ruins, and lagoon vistas.',
      feeUsd: 40,
      feeLkr: 12000,
    },
  },
  {
    id: 'jaffna-library',
    name: 'Jaffna Public Library',
    location: 'Esplanade Civic Quarter, Jaffna',
    distanceFromHotel: '8 min drive (3.2 km)',
    duration: '2 Hours',
    description:
      'Beloved Indo-Saracenic architectural landmark with gleaming white domes, serene reading verandahs, and landscaped gardens—a timeless symbol of Jaffna scholarship.',
    image: DEFAULT_IMAGES.jaffnaLibrary,
    guide: {
      id: 'guide-kalaivani',
      name: 'Kalaivani Subramaniam',
      initials: 'KS',
      title: 'Literary & Architectural Docent',
      experienceYears: 10,
      languages: ['Tamil', 'English', 'Hindi'],
      specialty: 'Indo-Saracenic Revival Design & Tamil Literary History',
      bio: 'A former heritage librarian who guides visitors through the library’s grand colonial-revival facade, gardens, and adjoining civic monuments.',
      feeUsd: 35,
      feeLkr: 10500,
    },
  },
];

export const USD_TO_LKR_RATE = 300;

export interface TransferVehicleOption {
  id: 'van' | 'car';
  name: string;
  capacityLabel: string;
  luggageNote: string;
  image: string;
  ratesUsd: {
    jaf: number;
    cmb: number;
    station: number;
  };
  ratesLkr: {
    jaf: number;
    cmb: number;
    station: number;
  };
}

export interface TransferAirportOption {
  id: 'jaf' | 'cmb' | 'station';
  name: string;
  code: string;
  distanceNote: string;
}

export const AIRPORT_TRANSFER_VEHICLES: TransferVehicleOption[] = [
  {
    id: 'van',
    name: 'Luxury Executive Tourist Van',
    capacityLabel: 'Up to 7 Tourists',
    luggageNote: 'Ample Luggage Bay · Dual A/C · Wi-Fi',
    image: DEFAULT_IMAGES.airportTransferVan,
    ratesUsd: {
      jaf: 45,
      cmb: 220,
      station: 25,
    },
    ratesLkr: {
      jaf: 13500,
      cmb: 66000,
      station: 7500,
    },
  },
  {
    id: 'car',
    name: 'Executive Luxury Sedan Car',
    capacityLabel: 'Up to 3 Tourists',
    luggageNote: 'Leather Interior · Quiet Climate Cabin',
    image: DEFAULT_IMAGES.airportTransferCar,
    ratesUsd: {
      jaf: 30,
      cmb: 165,
      station: 18,
    },
    ratesLkr: {
      jaf: 9000,
      cmb: 49500,
      station: 5400,
    },
  },
];

export const AIRPORT_TRANSFER_AIRPORTS: TransferAirportOption[] = [
  {
    id: 'jaf',
    name: 'Jaffna International Airport (Palaly)',
    code: 'JAF',
    distanceNote: '28 min · 18 km from Nallur',
  },
  {
    id: 'cmb',
    name: 'Bandaranaike International Airport (Colombo)',
    code: 'CMB',
    distanceNote: 'Private Highway Tourist Transfer',
  },
  {
    id: 'station',
    name: 'Jaffna Railway Station / KKS Port',
    code: 'JFN',
    distanceNote: '10 min · City Heritage Transfer',
  },
];

export const HOTEL_FACILITIES: FacilityItem[] = [
  {
    id: 'wifi',
    number: '01',
    title: 'High-Speed Free Wi-Fi',
    subtitle: 'Seamless Sanctuary Connectivity',
    hours: '24 Hours · Complimentary',
    description:
      'Dedicated fiber-optic wireless connectivity throughout every suite, courtyard verandah, Amuthasurabi restaurant, and banquet hall.',
    highlights: [
      'Private enterprise-grade access points inside every suite',
      'Seamless coverage across poolside loungers & lotus courtyard',
      'Dedicated high-bandwidth support for executive study suites',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.about,
        title: 'Sunlit Courtyard Lounge',
        caption: 'Uninterrupted fiber connectivity across tranquil reading lounges and verandahs.',
      },
      {
        url: DEFAULT_IMAGES.premierExecutive,
        title: 'Executive Suite Study',
        caption: 'High-speed wired and wireless workspace inside Premier Executive Suites.',
      },
    ],
  },
  {
    id: 'restaurant',
    number: '02',
    title: 'Amuthasurabi Restaurant',
    subtitle: 'Signature Tamil Fine Dining · Yaazh Empire Hotel',
    hours: '6:30 AM – 10:30 PM Daily',
    description:
      'Our flagship imaginary culinary jewel, Amuthasurabi blends carved Jaffna teakwood dining halls with authentic Tamil lagoon feasts and international cuisine.',
    highlights: [
      'Hand-hammered brassware service & live stone-roasted Jaffna spice kitchen',
      'Private lotus-pool terrace seating under antique hanging brass lanterns',
      'Jaffna lagoon crab curry, crisp wood-fired appam & artisanal palmyra desserts',
    ],
    showHotelLogo: true,
    isDiningVenue: true,
    photos: [
      {
        url: DEFAULT_IMAGES.amuthasurabiHall,
        title: 'Amuthasurabi Grand Dining Hall',
        caption: 'Carved dark teakwood pillars, warm brass lanterns, and candlelit 5-star elegance.',
      },
      {
        url: DEFAULT_IMAGES.amuthasurabiTerrace,
        title: 'Amuthasurabi Poolside Terrace',
        caption: 'Authentic Tamil banana-leaf and hammered brass hospitality beside the reflecting pool.',
      },
      {
        url: DEFAULT_IMAGES.dining,
        title: 'Amuthasurabi Royal Culinary Table',
        caption: 'Signature Jaffna lagoon crab curry, wood-fired hoppers, and coastal delicacies.',
      },
    ],
  },
  {
    id: 'ac',
    number: '03',
    title: 'Precision Air Conditioning',
    subtitle: 'Whisper-Quiet Climate Control',
    hours: '24 Hours · Individual Thermostats',
    description:
      'Whisper-quiet individual climate control calibrated for tropical northern warmth across all rooms, suites, and dining halls.',
    highlights: [
      'Silent inverter cooling engineered for undisturbed sleep',
      'Individual room digital climate calibration with fresh-air filtration',
      'Climate-controlled dining halls & private event pavilions',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.royalSuite,
        title: 'Royal Heritage Suite Sanctuary',
        caption: 'Cool, whisper-quiet interiors balanced against breezy timber shutters.',
      },
      {
        url: DEFAULT_IMAGES.deluxeCourtyard,
        title: 'Deluxe Courtyard Room',
        caption: 'Effortless indoor climate comfort opening onto shaded tropical ferns.',
      },
    ],
  },
  {
    id: 'room-service',
    number: '04',
    title: '24-Hour Room Service',
    subtitle: 'Attentive In-Suite Virunthombal Care',
    hours: 'Available 24/7',
    description:
      'Attentive in-suite dining from the Amuthasurabi kitchen, freshly brewed Ceylon hill-country teas, and evening hospitality anytime.',
    highlights: [
      'Direct private butler call & contactless in-suite dining menu',
      'Fresh Jaffna breakfast & Ceylon silver tips tea delivered to your balcony',
      'Late-night artisanal snacks, herbal infusions, and turndown care',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.dining,
        title: 'Private In-Suite Brass Dining',
        caption: 'Prepared fresh to order in the Amuthasurabi kitchen and served in-suite.',
      },
      {
        url: DEFAULT_IMAGES.royalSuite,
        title: 'Morning Balcony Tea Service',
        caption: 'Wake to fragrant Ceylon tea served on your private limestone verandah.',
      },
    ],
  },
  {
    id: 'parking',
    number: '05',
    title: 'Secure Guest Parking',
    subtitle: 'Private Valet Portico & Courtyard Parking',
    hours: '24/7 Valet & Security Patrol',
    description:
      'Complimentary shaded private parking with 24-hour guarded security, brass-lit stone driveway, and seamless valet arrival at our portico.',
    highlights: [
      'Dedicated limestone arrival portico with uniformed 24-hour valet attendants',
      'Shaded stone-paved private parking bays guarded continuously',
      'Complimentary luggage porterage and private airport transfer staging',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.valetParking,
        title: 'Grand Limestone Portico & Guest Parking',
        caption: 'Brass-lantern lit stone courtyard and 24-hour attended valet arrival bay.',
      },
      {
        url: DEFAULT_IMAGES.hero,
        title: 'Temple Road Sanctuary Entrance',
        caption: 'Tranquil evening approach framed by palmyra palms in Nallur.',
      },
    ],
  },
  {
    id: 'gym',
    number: '06',
    title: 'Heritage Fitness Gym',
    subtitle: 'Walnut & Brass Wellness Studio',
    hours: '5:30 AM – 10:00 PM Daily',
    description:
      'Modern luxury gymnasium featuring cardio stations, free weights, and floor-to-ceiling garden views wrapped in warm walnut and brass finishes.',
    highlights: [
      'Contemporary treadmills, elliptical trainers & sculpted free-weight rack',
      'Sunlit floor-to-ceiling glass looking directly onto lush palm gardens',
      'Complimentary chilled towels, infused coconut water & personal training on request',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.fitnessGym,
        title: 'Walnut & Glass Fitness Studio',
        caption: 'Modern strength and cardio suite bathed in natural garden light.',
      },
    ],
  },
  {
    id: 'pool',
    number: '07',
    title: 'Courtyard Swimming Pool',
    subtitle: 'Emerald Infinity Pool & Sun Deck',
    hours: '6:00 AM – 9:00 PM Daily',
    description:
      'Serene emerald-tiled courtyard infinity pool bordered by carved stone water spouts, teakwood loungers, and golden hour palmyra reflections.',
    highlights: [
      'Mineral-balanced emerald stone pool with carved granite water spouts',
      'Shaded teakwood sun loungers with organic ivory cushions & poolside towels',
      'Golden-hour poolside refreshments delivered from Amuthasurabi terrace',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.swimmingPool,
        title: 'Emerald Infinity Pool at Golden Hour',
        caption: 'Calm palmyra reflections, brass lanterns, and carved stone spouts.',
      },
    ],
  },
  {
    id: 'events',
    number: '08',
    title: 'Event & Function Facilities',
    subtitle: 'Banquet Pavilion & Lotus Courtyard',
    hours: 'Custom Event Scheduling',
    description:
      'Regal banquet hall and open-air lotus courtyard tailored for Tamil heritage weddings, executive summits, and bespoke gala dinners.',
    highlights: [
      'Custom banquet menus crafted exclusively by Amuthasurabi culinary chefs',
      'Lantern-lit reflecting courtyard accommodating intimate ceremonies & galas',
      'Dedicated concierge coordination for traditional floral & brass décor',
    ],
    photos: [
      {
        url: DEFAULT_IMAGES.hero,
        title: 'Lantern-Lit Evening Courtyard',
        caption: 'Dramatic architectural backdrop for weddings and gala celebrations.',
      },
      {
        url: DEFAULT_IMAGES.amuthasurabiHall,
        title: 'Amuthasurabi Private Banquet Wing',
        caption: 'Hand-carved teak pillars and timeless Tamil hospitality for distinguished gatherings.',
      },
    ],
  },
  {
    id: 'airport-transfer',
    number: '09',
    title: 'Private Airport Transfer',
    subtitle: 'Chauffeur-Driven Tourist Vans & Luxury Cars',
    hours: '24/7 Flight-Tracked Transfers',
    description:
      'Seamless tourist transfers between Yaazh Empire Hotel and Jaffna International Airport (JAF) or Colombo Airport (CMB) in executive vans and luxury sedans with uniformed chauffeurs.',
    highlights: [
      'Spacious executive passenger vans (up to 7 tourists) & luxury sedan cars (up to 3 tourists)',
      'Dedicated uniformed hotel chauffeur with real-time flight arrival tracking & luggage care',
      'Complimentary cold Ceylon mineral water, chilled towels, and onboard Wi-Fi throughout the journey',
    ],
    isTransferService: true,
    photos: [
      {
        url: DEFAULT_IMAGES.airportTransferVan,
        title: 'Executive Tourist Transfer Van',
        caption: 'Spacious air-conditioned Mercedes passenger van staged at our Jaffna limestone portico.',
      },
      {
        url: DEFAULT_IMAGES.airportTransferDriver,
        title: 'Uniformed Hotel Chauffeur & Meet-and-Greet',
        caption: 'Courteous bilingual driver welcoming arriving tourists with door-to-door luggage service.',
      },
      {
        url: DEFAULT_IMAGES.airportTransferCar,
        title: 'Signature Executive Sedan Car',
        caption: 'Refined luxury sedan tailored for couples and solo travelers heading to JAF or CMB.',
      },
    ],
  },
  {
    id: 'tour-guides',
    number: '10',
    title: 'Tour Arrangement & Guides',
    subtitle: '6 Iconic Jaffna Heritage Sites · Dedicated Personal Guides',
    hours: 'Daily Private Excursions · 6:30 AM – 6:30 PM',
    description:
      'Curated private excursions to Jaffna’s most sacred temples and historic landmarks—Nallur Kandaswamy Kovil, Vallipuram Kovil, Keerimalai Kovil, Nainativu Kovil, Jaffna Fort, and Jaffna Public Library—each paired with its own specialist tourist guide.',
    highlights: [
      'Individual certified local tourist guide assigned specifically to each Jaffna landmark',
      'Private A/C hotel transport & island ferry coordination arranged directly by our concierge',
      'Direct individual guide booking in USD or LKR with multilingual Tamil, English & Sinhala experts',
    ],
    isTourService: true,
    photos: [
      {
        url: DEFAULT_IMAGES.nallurKovil,
        title: 'Nallur Kandaswamy Kovil',
        caption: 'Guided by Sivakumar Selvarajah · Golden Dravidian gopuram moments from our hotel.',
      },
      {
        url: DEFAULT_IMAGES.vallipuramKovil,
        title: 'Vallipuram Aalvar Kovil',
        caption: 'Guided by Priyadharshini Navaratnam · Ancient coastal shrine amidst Point Pedro dunes.',
      },
      {
        url: DEFAULT_IMAGES.keerimalaiKovil,
        title: 'Keerimalai Naguleswaram Kovil',
        caption: 'Guided by Mahendran Thambiah · Seaside temple and sacred natural freshwater springs.',
      },
      {
        url: DEFAULT_IMAGES.nainativuKovil,
        title: 'Nainativu Nagapooshani Amman Kovil',
        caption: 'Guided by Nithyanandan Balakrishnan · Sacred island temple across the turquoise lagoon.',
      },
      {
        url: DEFAULT_IMAGES.jaffnaFort,
        title: 'Jaffna Fort',
        caption: 'Guided by Anantharajan Kugathasan · 17th-century coral-stone star fortress overlooking the lagoon.',
      },
      {
        url: DEFAULT_IMAGES.jaffnaLibrary,
        title: 'Jaffna Public Library',
        caption: 'Guided by Kalaivani Subramaniam · Iconic Indo-Saracenic domed literary landmark.',
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-courtyard-twilight',
    title: 'The Lotus Reflecting Courtyard',
    category: 'Architecture',
    caption: 'Limestone arches and brass lanterns mirrored across our tranquil dusk reflecting pool.',
    image: DEFAULT_IMAGES.hero,
    span: 'wide',
  },
  {
    id: 'g-heritage-lounge',
    title: 'Rosewood & Lattice Lounge',
    category: 'Grounds',
    caption: 'Hand-carved columns and sunlit timber screens opening onto tropical ferns.',
    image: DEFAULT_IMAGES.about,
    span: 'tall',
  },
  {
    id: 'g-amuthasurabi',
    title: 'Amuthasurabi Dining Hall',
    category: 'Dining',
    caption: 'Our signature restaurant framed by carved teakwood columns and candlelit brass lanterns.',
    image: DEFAULT_IMAGES.amuthasurabiHall,
    span: 'normal',
  },
  {
    id: 'g-swimming-pool',
    title: 'Emerald Courtyard Pool',
    category: 'Grounds',
    caption: 'Infinity courtyard pool framed by carved stone spouts and palmyra palms.',
    image: DEFAULT_IMAGES.swimmingPool,
    span: 'normal',
  },
  {
    id: 'g-royal-suite',
    title: 'Royal Heritage Suite',
    category: 'Suites',
    caption: 'Artisanal carved teakwood canopy bed dressed in crisp ivory linen and gold silk.',
    image: DEFAULT_IMAGES.royalSuite,
    span: 'normal',
  },
  {
    id: 'g-dining-feast',
    title: 'Amuthasurabi Heritage Feast',
    category: 'Dining',
    caption: 'Signature Jaffna lagoon crab curry and crispy appam presented in hammered brass.',
    image: DEFAULT_IMAGES.dining,
    span: 'normal',
  },
  {
    id: 'g-deluxe-terrace',
    title: 'Deluxe Garden Terrace',
    category: 'Suites',
    caption: 'Floor-to-ceiling openings connecting plush cream interiors to private palmyra palms.',
    image: DEFAULT_IMAGES.deluxeCourtyard,
    span: 'normal',
  },
  {
    id: 'g-fitness-gym',
    title: 'Walnut & Brass Gym',
    category: 'Grounds',
    caption: 'Sunlit wellness studio overlooking lush tropical gardens.',
    image: DEFAULT_IMAGES.fitnessGym,
    span: 'normal',
  },
  {
    id: 'g-valet-parking',
    title: 'Limestone Arrival Portico & Parking',
    category: 'Architecture',
    caption: 'Illuminated private valet courtyard and secure guest parking at dusk.',
    image: DEFAULT_IMAGES.valetParking,
    span: 'wide',
  },
  {
    id: 'g-premier-suite',
    title: 'Premier Executive Suite',
    category: 'Suites',
    caption: 'Warm cove illumination over deep espresso paneling and brushed gold detailing.',
    image: DEFAULT_IMAGES.premierExecutive,
    span: 'normal',
  },
  {
    id: 'g-airport-van',
    title: 'Airport Transfer Executive Van',
    category: 'Architecture',
    caption: 'Private tourist transfer van ready beneath the lantern-lit Jaffna portico.',
    image: DEFAULT_IMAGES.airportTransferVan,
    span: 'normal',
  },
  {
    id: 'g-airport-driver',
    title: 'Chauffeur Meet & Greet',
    category: 'Grounds',
    caption: 'Dedicated uniformed hotel driver welcoming guests for private airport transfers.',
    image: DEFAULT_IMAGES.airportTransferDriver,
    span: 'normal',
  },
];

export const DINING_COURSES: DiningCourse[] = [
  {
    id: 'heritage-dinner',
    tabLabel: 'Jaffna Heritage Dinner',
    title: 'A Celebration of Northern Tamil Flavors',
    hours: '6:30 PM – 10:30 PM Daily',
    description:
      'Served on dark teakwood in hand-hammered brass vessels, our evening tasting honors centuries of Jaffna spice craft—fresh coastal catch, stone-ground curry powders, and organic palmyra sweetness.',
    dishes: [
      {
        name: 'Yaazh Signature Lagoon Crab Curry',
        detail: 'Whole blue swimmer crab simmered in roasted Jaffna curry spices, drumstick leaf, and fresh coconut milk.',
        origin: 'Jaffna Lagoon Catch',
      },
      {
        name: 'Crisp Wood-Fired Appam & Odiyal Kool',
        detail: 'Lacy fermented rice hoppers paired with traditional palmyra-root seafood broth.',
        origin: 'Northern Heritage Recipe',
      },
      {
        name: 'Mutton Peratal & String Hoppers',
        detail: 'Slow-braised spiced mutton tossed with shallots, black pepper, and hand-pressed idiyappam.',
        origin: 'Temple Road Spice Blend',
      },
      {
        name: 'Palmyra Jaggery Payasam',
        detail: 'Cardamom-infused milk pudding finished with toasted cashews and golden palmyra treacle.',
        origin: 'Kilinochchi Palmyra Groves',
      },
    ],
  },
  {
    id: 'morning-table',
    tabLabel: 'Breakfast & Ceylon Tea',
    title: 'Sunlit Courtyard Mornings',
    hours: '6:30 AM – 10:30 AM Daily',
    description:
      'Awaken to the aroma of freshly roasted Jaffna coffee, single-estate Ceylon silver tips tea, and warm traditional breakfast specialties prepared to order.',
    dishes: [
      {
        name: 'Traditional Pittu & Coconut Sambol',
        detail: 'Steamed red-rice and grated coconut cylinders served with caramelised onion sambol and tempered dhal.',
        origin: 'Heritage Morning Table',
      },
      {
        name: 'Masala Thosai & Mint-Coconut Chutney',
        detail: 'Golden crisp rice-lentil crepes with spiced potato filling and stone-ground chutneys.',
        origin: 'South Indian & Tamil Craft',
      },
      {
        name: 'Tropical Fruit & Palmyra Yogurt Bowl',
        detail: 'Karutha Colomban mango, red papaya, and wood-apple preserve over chilled curd.',
        origin: 'Jaffna Peninsula Orchards',
      },
    ],
  },
  {
    id: 'private-courtyard',
    tabLabel: 'Private Courtyard Dining',
    title: 'Candlelit Evenings Under the Palms',
    hours: 'By Prior Reservation',
    description:
      'Reserve a secluded lantern-lit table beside the lotus reflecting pool for anniversaries, family celebrations, or bespoke multi-course chef tastings.',
    dishes: [
      {
        name: 'Five-Course Royal Virunthombal Tasting',
        detail: 'Curated seasonal seafood, vegetarian temple-inspired delicacies, and artisanal sorbets.',
        origin: 'Chef’s Private Menu',
      },
      {
        name: 'Nelli & Ginger Botanical Pairings',
        detail: 'House-pressed gooseberry, palmyra nectar, and spiced ginger infusions chilled to perfection.',
        origin: 'Artisanal Non-Alcoholic & Cellar Selections',
      },
    ],
  },
];

export const HOTEL_CONTACT = {
  name: 'Yaazh Empire Hotel',
  addressLine1: 'No. 48 Temple Road, Nallur',
  addressLine2: 'Jaffna 40000, Northern Province, Sri Lanka',
  phone: '+94 740753558',
  phoneHref: '+94740753558',
  whatsappDisplay: '0740753558',
  whatsapp: '94740753558',
  email: 'rajaseelanakshan@gmail.com',
  coordinates: '9.6746° N, 80.0294° E',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nallur+Jaffna+Sri+Lanka',
};

export interface ReviewItem {
  id: string;
  userId?: string;
  guestName: string;
  guestLocation: string;
  stayType: string;
  rating: number;
  comment: string;
  dateLabel: string;
  isFeatured?: boolean;
}

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'featured-aravindan',
    guestName: 'Dr. Aravindan Subramaniam',
    guestLocation: 'London, United Kingdom',
    stayType: 'Royal Heritage Suite',
    rating: 5,
    comment:
      'Waking to temple bells drifting over the lotus courtyard while enjoying Ceylon silver tips tea on our carved teakwood balcony was unforgettable. Every detail reflects authentic Jaffna royalty with serene 5-star warmth.',
    dateLabel: 'Verified Guest Stay',
    isFeatured: true,
  },
  {
    id: 'featured-wijesinghe',
    guestName: 'Kavitha & Ramesh Wijesinghe',
    guestLocation: 'Colombo, Sri Lanka',
    stayType: 'Yaazh Royal Dining Room',
    rating: 5,
    comment:
      'The Jaffna lagoon crab curry and crispy wood-fired appam served in hammered brassware are unmatched anywhere on the island. True Tamil Virunthombal hospitality from arrival to farewell.',
    dateLabel: 'Verified Dining & Stay',
    isFeatured: true,
  },
  {
    id: 'featured-beaumont',
    guestName: 'Claire Beaumont',
    guestLocation: 'Paris, France',
    stayType: 'Deluxe Courtyard Room',
    rating: 5,
    comment:
      'An oasis of tranquility in Nallur. The sunlit rosewood lounge, immaculate ivory linens, and private tropical terrace made our northern Sri Lanka journey extraordinary.',
    dateLabel: 'Verified Guest Stay',
    isFeatured: true,
  },
  {
    id: 'featured-krishnan',
    guestName: 'Prashanth & Meera Krishnan',
    guestLocation: 'Toronto, Canada',
    stayType: 'Premier Executive Suite',
    rating: 5,
    comment:
      'We celebrated our family reunion here and felt embraced as honored family. Quiet luxury, thoughtful concierge care, and timeless Jaffna architecture—five stars in every sense.',
    dateLabel: 'Verified Guest Stay',
    isFeatured: true,
  },
];

export type FestivalOfferId =
  | 'none'
  | 'nallur-festival'
  | 'deepavali'
  | 'thai-pongal'
  | 'new-year';

export interface FestivalOffer {
  id: Exclude<FestivalOfferId, 'none'>;
  name: string;
  discountPercent: number;
  optionLabel: string;
  seasonNote: string;
}

export const FESTIVAL_DISCOUNTS: FestivalOffer[] = [
  {
    id: 'nallur-festival',
    name: 'Nallur Festival',
    discountPercent: 15,
    optionLabel: 'Nallur Festival - 15% OFF',
    seasonNote: 'Aadi / Nallur Kandaswamy Chariot Season',
  },
  {
    id: 'deepavali',
    name: 'Deepavali',
    discountPercent: 20,
    optionLabel: 'Deepavali - 20% OFF',
    seasonNote: 'Festival of Lights Celebration',
  },
  {
    id: 'thai-pongal',
    name: 'Thai Pongal',
    discountPercent: 15,
    optionLabel: 'Thai Pongal - 15% OFF',
    seasonNote: 'Tamil Harvest Thanksgiving',
  },
  {
    id: 'new-year',
    name: 'New Year',
    discountPercent: 20,
    optionLabel: 'New Year - 20% OFF',
    seasonNote: 'Tamil & Sinhala New Year / Festive Season',
  },
];

export function formatCurrencyUsd(amount: number): string {
  const rounded = Number(amount.toFixed(2));
  if (Number.isInteger(rounded)) {
    return `$${rounded.toLocaleString()}`;
  }
  return `$${rounded.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

