export type Language = 'en' | 'ta' | 'si';

export interface TranslationPack {
  langName: string;
  nav: {
    home: string;
    about: string;
    rooms: string;
    facilities: string;
    gallery: string;
    dining: string;
    reviews: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    kicker: string;
    heading: string;
    subtitle: string;
    exploreRooms: string;
    bookStay: string;
    discover: string;
  };
  about: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
  };
  rooms: {
    kicker: string;
    title: string;
    subtitle: string;
    ratesIn: string;
    updatePhotos: string;
    perNight: string;
    includedFacilities: string;
    viewDetails: string;
    view360: string;
    bookNow: string;
    filterAll: string;
    filterSuites: string;
    filterDeluxe: string;
    filterFamily: string;
    filterOutdoor: string;
    amenityAll: string;
    amenityBalconyTerrace: string;
    amenityRoomService24h: string;
    amenityWorkspace: string;
    sortLabel: string;
    sortRecommended: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortSizeDesc: string;
    showingCount: string;
    resetFilters: string;
    noMatches: string;
    tourBadge: string;
    tourHint: string;
    tourAutoRotate: string;
    tourPause: string;
    tourResetView: string;
    tourZoomIn: string;
    tourZoomOut: string;
    tourHideHud: string;
    tourShowHud: string;
    tourBookSuite: string;
  };
  facilities: {
    kicker: string;
    title: string;
    subtitle: string;
    clickHint: string;
    viewPhotos: string;
    amuthasurabiBrand: string;
    hoursLabel: string;
    highlightsLabel: string;
    reserveRestaurantBtn: string;
    bookTransferBtn: string;
    bookTourBtn: string;
    closeBtn: string;
  };
  theme: {
    lightLabel: string;
    darkLabel: string;
    switchToDark: string;
    switchToLight: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    all: string;
  };
  dining: {
    kicker: string;
    title: string;
    subtitle: string;
    reserveTable: string;
    bannerCaption: string;
  };
  reviews: {
    kicker: string;
    title: string;
    subtitle: string;
    averageLabel: string;
    totalReviewsSuffix: string;
    verifiedBadge: string;
    formTitle: string;
    formSubtitle: string;
    ratingLabel: string;
    nameLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    stayTypeLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitBtn: string;
    submitting: string;
    publishedSuccess: string;
    verifyToSyncNotice: string;
    errCommentShort: string;
    errGeneric: string;
    deleteReview: string;
    ratingLabels: [string, string, string, string, string];
  };
  cta: {
    kicker: string;
    heading: string;
    subtitle: string;
    button: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directInfo: string;
    whatsappBtn: string;
    whatsappLabel: string;
    sendInquiry: string;
    fullName: string;
    emailAddress: string;
    phoneOptional: string;
    message: string;
    submit: string;
    receivedTitle: string;
    hotelLocation: string;
    openGoogleMaps: string;
  };
  footer: {
    tagline: string;
    explore: string;
    reservationsAddress: string;
    bookStay: string;
    rights: string;
    quarter: string;
    backToTop: string;
  };
  whatsapp: {
    floatingLabel: string;
    bookingMessage: string;
  };
  auth: {
    gateKicker: string;
    gateTitle: string;
    gateSubtitle: string;
    continueGoogle: string;
    continueFacebook: string;
    orEmail: string;
    signInTab: string;
    signUpTab: string;
    fullNameLabel: string;
    emailLabel: string;
    passwordLabel: string;
    forgotPassword: string;
    signInEmailBtn: string;
    createAccountBtn: string;
    signingIn: string;
    resetSent: string;
    errFillFields: string;
    errFillName: string;
    errEnterEmailForReset: string;
    errPopupClosed: string;
    errProviderDisabled: string;
    errInvalidCreds: string;
    errEmailInUse: string;
    errWeakPassword: string;
    errAccountExistsDiff: string;
    errPopupBlocked: string;
    errGeneric: string;
    myReservations: string;
    signOut: string;
    verifyEmailBanner: string;
    resendVerification: string;
    refreshStatus: string;
    verificationSent: string;
    loadingStays: string;
    noStaysYet: string;
    bookFirstStay: string;
    statusRequested: string;
    statusCancelled: string;
    cancelStay: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    langName: 'English',
    nav: {
      home: 'Home',
      about: 'About Us',
      rooms: 'Rooms & Suites',
      facilities: 'Facilities',
      gallery: 'Gallery',
      dining: 'Dining',
      reviews: 'Reviews',
      contact: 'Contact Us',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Jaffna · Northern Sri Lanka',
      heading: 'EXPERIENCE THE ELEGANCE OF JAFFNA',
      subtitle: 'Where Tamil Heritage Meets Modern Luxury',
      exploreRooms: 'Explore Our Rooms',
      bookStay: 'Book Your Stay',
      discover: 'Discover',
    },
    about: {
      kicker: 'Our Heritage & Sanctuary',
      title: 'Rooted in Jaffna’s Timeless Grace',
      p1: 'Named after the sacred Yaazh—the ancient Tamil harp celebrated in Sangam poetry—Yaazh Empire Hotel stands as a tranquil five-star sanctuary along Temple Road in Nallur, Jaffna.',
      p2: 'Every archway, carved rosewood column, and sunlit courtyard celebrates the enduring hospitality of northern Sri Lanka—known in Tamil tradition as Virunthombal, the heartfelt art of welcoming every guest as family.',
      p3: 'From whisper-quiet suites crafted in local teak and brushed brass to candlelit coastal dining, we unite refined contemporary comfort with the soul of Jaffna’s cultural heartland.',
      stat1Label: 'Heritage Suites',
      stat2Label: 'Jaffna Hospitality',
      stat3Label: 'To Nallur Kovil',
    },
    rooms: {
      kicker: 'Accommodations',
      title: 'Rooms & Signature Suites',
      subtitle:
        'Each residence is thoughtfully appointed with royal teakwood, brushed brass fixtures, and serene views of our tropical Jaffna courtyard.',
      ratesIn: 'Rates in:',
      updatePhotos: 'Update hotel & room photographs',
      perNight: '/ night',
      includedFacilities: 'Included Facilities',
      viewDetails: 'Details',
      view360: '360° View',
      bookNow: 'Book Now',
      filterAll: 'All Rooms',
      filterSuites: 'Heritage Suites',
      filterDeluxe: 'Garden Rooms',
      filterFamily: 'Family (3 Guests)',
      filterOutdoor: 'Balcony & Terrace',
      amenityAll: 'All Amenities',
      amenityBalconyTerrace: 'Balcony / Terrace',
      amenityRoomService24h: '24h Room Service',
      amenityWorkspace: 'Study Desk',
      sortLabel: 'Sort by',
      sortRecommended: 'Recommended',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortSizeDesc: 'Size: Largest First',
      showingCount: 'rooms shown',
      resetFilters: 'Reset Filters',
      noMatches: 'No rooms match this exact combination of filters.',
      tourBadge: '360° Virtual Tour',
      tourHint: 'Drag to look around 360° · Scroll to zoom · Click pins for suite highlights',
      tourAutoRotate: 'Auto Tour',
      tourPause: 'Pause Tour',
      tourResetView: 'Reset View',
      tourZoomIn: 'Zoom In',
      tourZoomOut: 'Zoom Out',
      tourHideHud: 'Hide Controls',
      tourShowHud: 'Show Controls',
      tourBookSuite: 'Book This Suite',
    },
    facilities: {
      kicker: 'Confirmed Offerings',
      title: 'Hotel Facilities & Services',
      subtitle:
        'Explore Amuthasurabi restaurant, our emerald courtyard swimming pool, walnut fitness gym, valet parking, and private van & car airport transfers. Click any facility to view its gallery.',
      clickHint: 'Click any facility card to explore photographs & details',
      viewPhotos: 'View Photos',
      amuthasurabiBrand: 'Amuthasurabi · Signature Restaurant of Yaazh Empire Hotel',
      hoursLabel: 'Hours',
      highlightsLabel: 'Facility Highlights',
      reserveRestaurantBtn: 'Reserve a Table at Amuthasurabi',
      bookTransferBtn: 'Book Airport Transfer',
      bookTourBtn: 'Book Tour & Personal Guide',
      closeBtn: 'Close',
    },
    theme: {
      lightLabel: 'Light',
      darkLabel: 'Dark',
      switchToDark: 'Switch to Dark Mode',
      switchToLight: 'Switch to Light Mode',
    },
    gallery: {
      kicker: 'Visual Chronicle',
      title: 'Gallery of Yaazh Empire',
      subtitle:
        'Explore our lantern-lit reflecting courtyard, bespoke teakwood suites, and authentic Jaffna dining spaces.',
      all: 'All',
    },
    dining: {
      kicker: 'Culinary Heritage',
      title: 'Yaazh Royal Dining Room',
      subtitle:
        'Celebrate the vibrant soul of Jaffna gastronomy. Our culinary team crafts authentic Tamil heirloom recipes alongside contemporary international classics—served on dark teakwood in hand-hammered brassware.',
      reserveTable: 'Reserve a Table',
      bannerCaption: 'Fresh Jaffna Lagoon Catch · Stone-Roasted Spices · Palmyra Delicacies',
    },
    reviews: {
      kicker: 'Guest Reflections',
      title: 'Cherished Words From Our Guests',
      subtitle:
        'Discover heartfelt stories from travelers who experienced our Nallur sanctuary, and share your own impressions of Yaazh Empire Hotel.',
      averageLabel: 'Guest Excellence',
      totalReviewsSuffix: 'Guest Reviews',
      verifiedBadge: '5-Star Hospitality',
      formTitle: 'Write a Guest Review',
      formSubtitle:
        'Share your stay, dining experience, or favorite memory in Jaffna with future visitors.',
      ratingLabel: 'Your Rating',
      nameLabel: 'Your Name *',
      locationLabel: 'City / Country',
      locationPlaceholder: 'e.g. Colombo, Sri Lanka',
      stayTypeLabel: 'Suite or Experience',
      commentLabel: 'Your Review & Comment *',
      commentPlaceholder:
        'Share what made your stay or dining experience memorable at Yaazh Empire Hotel...',
      submitBtn: 'Publish Review',
      submitting: 'Publishing...',
      publishedSuccess: 'Thank you! Your review has been published.',
      verifyToSyncNotice:
        'Saved to your browser preview. Verify your email address to publish reviews globally for all guests.',
      errCommentShort: 'Please write at least 5 characters in your review comment.',
      errGeneric: 'Unable to publish your review right now. Please try again.',
      deleteReview: 'Remove',
      ratingLabels: ['Poor', 'Fair', 'Good', 'Very Good', 'Extraordinary · 5 Stars'],
    },
    cta: {
      kicker: 'Reservations & Hospitality',
      heading: 'YOUR PERFECT STAY BEGINS HERE',
      subtitle: 'Discover comfort, elegance, and unforgettable hospitality at Yaazh Empire Hotel.',
      button: 'Book Your Stay',
    },
    contact: {
      kicker: 'Concierge & Location',
      title: 'Connect With Us',
      subtitle:
        'Our Jaffna concierge desk is delighted to assist with private transfers, suite inquiries, wedding events, and bespoke northern excursions.',
      directInfo: 'Direct Hotel Information',
      whatsappBtn: 'WhatsApp Concierge',
      whatsappLabel: 'WhatsApp',
      sendInquiry: 'Send an Inquiry',
      fullName: 'Full Name *',
      emailAddress: 'Email Address *',
      phoneOptional: 'Phone / WhatsApp (Optional)',
      message: 'Message *',
      submit: 'Send Inquiry',
      receivedTitle: 'Inquiry Received',
      hotelLocation: 'Hotel Location',
      openGoogleMaps: 'Open in Google Maps',
    },
    footer: {
      tagline:
        'Where Tamil cultural heritage meets modern five-star hospitality in the serene heart of Nallur, Jaffna.',
      explore: 'Explore',
      reservationsAddress: 'Reservations & Address',
      bookStay: 'Book Your Stay',
      rights: 'Yaazh Empire Hotel, Jaffna. All rights reserved.',
      quarter: 'Nallur Heritage Quarter · Northern Sri Lanka',
      backToTop: 'Back to Top',
    },
    whatsapp: {
      floatingLabel: 'Book via WhatsApp',
      bookingMessage:
        'Hello Yaazh Empire Hotel, I would like to inquire about booking a room stay.',
    },
    auth: {
      gateKicker: 'Guest Sanctuary Access',
      gateTitle: 'Welcome to Yaazh Empire',
      gateSubtitle:
        'Sign in with Google, Facebook, or Email to explore our heritage suites and reserve your stay in Jaffna.',
      continueGoogle: 'Continue with Google',
      continueFacebook: 'Continue with Facebook',
      orEmail: 'or continue with email',
      signInTab: 'Sign In',
      signUpTab: 'Create Account',
      fullNameLabel: 'Full Name',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      forgotPassword: 'Forgot password?',
      signInEmailBtn: 'Sign In with Email',
      createAccountBtn: 'Create Guest Account',
      signingIn: 'Signing in...',
      resetSent: 'Password reset link sent to your email address.',
      errFillFields: 'Please enter both your email address and password.',
      errFillName: 'Please enter your full name to create your guest account.',
      errEnterEmailForReset: 'Enter your email address above first to receive a reset link.',
      errPopupClosed: 'Sign-in window was closed before completing authentication.',
      errProviderDisabled:
        'This sign-in provider is not yet enabled in Firebase Console Authentication settings.',
      errInvalidCreds: 'Invalid email or password. Please check your credentials.',
      errEmailInUse: 'An account with this email already exists. Please sign in instead.',
      errWeakPassword: 'Please choose a stronger password (at least 6 characters).',
      errAccountExistsDiff:
        'An account already exists with this email under another sign-in provider.',
      errPopupBlocked: 'Please allow popups for this site to sign in.',
      errGeneric: 'Unable to complete sign-in right now. Please try again.',
      myReservations: 'My Reservations',
      signOut: 'Sign Out',
      verifyEmailBanner:
        'Please verify your email address via the link sent to your inbox to sync reservations to your cloud profile.',
      resendVerification: 'Resend Verification Email',
      refreshStatus: 'Refresh Status',
      verificationSent: 'Verification email sent. Please check your inbox.',
      loadingStays: 'Loading your reservations...',
      noStaysYet: 'You have no saved reservations yet.',
      bookFirstStay: 'Reserve Your Stay',
      statusRequested: 'Requested',
      statusCancelled: 'Cancelled',
      cancelStay: 'Cancel',
    },
  },
  ta: {
    langName: 'தமிழ்',
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      rooms: 'அறைகள் & சூட்கள்',
      facilities: 'வசதிகள்',
      gallery: 'படத்தொகுப்பு',
      dining: 'உணவகம்',
      reviews: 'விமர்சனங்கள்',
      contact: 'தொடர்பு கொள்ள',
      bookNow: 'முன்பதிவு',
    },
    hero: {
      kicker: 'யாழ்ப்பாணம் · வட இலங்கை',
      heading: 'யாழ்ப்பாணத்தின் பாரம்பரிய அழகை அனுபவியுங்கள்',
      subtitle: 'தமிழ் பாரம்பரியமும் நவீன ஆடம்பரமும் இணையும் இடம்',
      exploreRooms: 'அறைகளைப் பார்வையிடுக',
      bookStay: 'தங்குமிடத்தை முன்பதிவு செய்க',
      discover: 'கண்டறியுங்கள்',
    },
    about: {
      kicker: 'எமது பாரம்பரியம் & விருந்தோம்பல்',
      title: 'யாழ்ப்பாணத்தின் காலத்தால் அழியாத பெருமையில் வேரூன்றியது',
      p1: 'சங்க இலக்கியத்தில் போற்றப்படும் புனிதமான யாழ் இசைக்கருவியின் பெயரால் அமைந்த யாழ் எம்பயர் ஹோட்டல், நல்லூர் கோவில் வீதியில் அமைதியான ஐந்து நட்சத்திர தங்குமிடமாக விளங்குகிறது.',
      p2: 'ஒவ்வொரு வளைவும், செதுக்கப்பட்ட ரோஸ்வுட் தூண்களும், சூரிய ஒளி படரும் முற்றமும் தமிழரின் உயரிய விருந்தோம்பல் மரபைப் பறைசாற்றுகின்றன.',
      p3: 'தேக்கு மர வேலைப்பாடுகள் கொண்ட அமைதியான அறைகள் முதல் மெழுகுவர்த்தி ஒளியில் வழங்கப்படும் யாழ்ப்பாண பாரம்பரிய உணவுகள் வரை, நவீன வசதியுடன் கலாச்சாரப் பெருமையை இணைக்கிறோம்.',
      stat1Label: 'பாரம்பரிய சூட்கள்',
      stat2Label: 'யாழ் விருந்தோம்பல்',
      stat3Label: 'நல்லூர் கந்தசாமி கோவில்',
    },
    rooms: {
      kicker: 'தங்குமிடங்கள்',
      title: 'அறைகள் மற்றும் அரச சூட்கள்',
      subtitle:
        'ஒவ்வொரு அறையும் தேக்கு மர அலங்காரம், பித்தளை விளக்குகள் மற்றும் பசுமையான முற்றக் காட்சிகளுடன் வடிவமைக்கப்பட்டுள்ளது.',
      ratesIn: 'கட்டண நாணயம்:',
      updatePhotos: 'ஹோட்டல் & அறைப் படங்களை மாற்றுக',
      perNight: '/ இரவு',
      includedFacilities: 'உள்ளடக்கிய வசதிகள்',
      viewDetails: 'விவரங்கள்',
      view360: '360° காட்சி',
      bookNow: 'முன்பதிவு செய்க',
      filterAll: 'அனைத்தும்',
      filterSuites: 'அரச சூட்கள்',
      filterDeluxe: 'தோட்ட அறைகள்',
      filterFamily: 'குடும்பம் (3 பேர்)',
      filterOutdoor: 'பால்கனி & முற்றம்',
      amenityAll: 'அனைத்து வசதிகள்',
      amenityBalconyTerrace: 'பால்கனி / முற்றம்',
      amenityRoomService24h: '24 மணி நேர சேவை',
      amenityWorkspace: 'பணி மேசை',
      sortLabel: 'வரிசைப்படுத்தல்',
      sortRecommended: 'பரிந்துரைக்கப்பட்டது',
      sortPriceAsc: 'குறைந்த கட்டணம் முதலில்',
      sortPriceDesc: 'அதிக கட்டணம் முதலில்',
      sortSizeDesc: 'பெரிய அறை முதலில்',
      showingCount: 'அறைகள்',
      resetFilters: 'வடிகட்டியை மீட்டமைக்கவும்',
      noMatches: 'தேர்ந்தெடுத்த வடிகட்டிகளுக்குப் பொருந்தும் அறைகள் இல்லை.',
      tourBadge: '360° மெய்நிகர் காட்சி',
      tourHint: '360° சுற்றிப் பார்க்க இழுக்கவும் · பெரிதாக்க உருட்டவும்',
      tourAutoRotate: 'தானியங்கி சுற்று',
      tourPause: 'நிறுத்து',
      tourResetView: 'மீட்டமை',
      tourZoomIn: 'பெரிதாக்கு',
      tourZoomOut: 'சிறிதாக்கு',
      tourHideHud: 'கட்டுப்பாடுகளை மறை',
      tourShowHud: 'கட்டுப்பாடுகளைக் காட்டு',
      tourBookSuite: 'முன்பதிவு செய்க',
    },
    facilities: {
      kicker: 'உறுதிசெய்யப்பட்ட சேவைகள்',
      title: 'ஹோட்டல் வசதிகள் & சேவைகள்',
      subtitle:
        'அமுதசுரபி உணவகம், நீச்சல் தடாகம், உடற்பயிற்சிக் கூடம், வாகன நிறுத்துமிடம் மற்றும் வேன் & கார் விமான நிலைய போக்குவரத்து சேவைகளின் படங்களைக் காண கிளிக் செய்யவும்.',
      clickHint: 'புகைப்படங்கள் மற்றும் விவரங்களைக் காண எந்த வசதியையும் கிளிக் செய்யவும்',
      viewPhotos: 'படங்களைக் காண்க',
      amuthasurabiBrand: 'அமுதசுரபி · யாழ் எம்பயர் ஹோட்டலின் சிறப்பு உணவகம்',
      hoursLabel: 'நேரம்',
      highlightsLabel: 'சிறப்பம்சங்கள்',
      reserveRestaurantBtn: 'அமுதசுரபியில் மேசை முன்பதிவு',
      bookTransferBtn: 'விமான நிலைய போக்குவரத்து முன்பதிவு',
      bookTourBtn: 'சுற்றுலா & வழிகாட்டி முன்பதிவு',
      closeBtn: 'மூடு',
    },
    theme: {
      lightLabel: 'ஒளி',
      darkLabel: 'இருள்',
      switchToDark: 'இருள் நிலைக்கு மாற்று',
      switchToLight: 'ஒளி நிலைக்கு மாற்று',
    },
    gallery: {
      kicker: 'காட்சிப் பதிவுகள்',
      title: 'யாழ் எம்பயர் படத்தொகுப்பு',
      subtitle:
        'விளக்கொளி படரும் நீர் முற்றம், தேக்கு மர அறைகள் மற்றும் யாழ்ப்பாண விருந்தோம்பல் காட்சிகளைக் காணுங்கள்.',
      all: 'அனைத்தும்',
    },
    dining: {
      kicker: 'உணவுப் பாரம்பரியம்',
      title: 'யாழ் அரச உணவகம்',
      subtitle:
        'யாழ்ப்பாணத்தின் தனித்துவமான சுவைகளை அனுபவியுங்கள். பாரம்பரிய தமிழ் சமையல் கலைஞர்களின் கைவண்ணத்தில் நண்டுக் கறி, அப்பம் மற்றும் பனைப் பொருட்கள் பரிமாறப்படுகின்றன.',
      reserveTable: 'மேசையை முன்பதிவு செய்க',
      bannerCaption: 'யாழ் கடல் நண்டுக் கறி · வறுத்த மசாலா · பனை இனிப்புகள்',
    },
    reviews: {
      kicker: 'விருந்தினர் கருத்துக்கள்',
      title: 'எமது விருந்தினர்களின் பாராட்டுரைகள்',
      subtitle:
        'யாழ் எம்பயர் ஹோட்டலில் தங்கிய விருந்தினர்களின் அனுபவங்களைப் படியுங்கள்; உங்கள் கருத்தையும் பகிர்ந்து கொள்ளுங்கள்.',
      averageLabel: 'சிறந்த மதிப்பீடு',
      totalReviewsSuffix: 'விருந்தினர் கருத்துக்கள்',
      verifiedBadge: '5-நட்சத்திர விருந்தோம்பல்',
      formTitle: 'உங்கள் விமர்சனத்தை எழுதுங்கள்',
      formSubtitle:
        'உங்கள் தங்குமிடம் அல்லது உணவக அனுபவத்தை எதிர்கால விருந்தினர்களுடன் பகிர்ந்து கொள்ளுங்கள்.',
      ratingLabel: 'உங்கள் மதிப்பீடு',
      nameLabel: 'உங்கள் பெயர் *',
      locationLabel: 'நகரம் / நாடு',
      locationPlaceholder: 'உதா: யாழ்ப்பாணம், இலங்கை',
      stayTypeLabel: 'அறை அல்லது அனுபவம்',
      commentLabel: 'உங்கள் கருத்து *',
      commentPlaceholder:
        'யாழ் எம்பயர் ஹோட்டலில் உங்கள் அனுபவம் எப்படி இருந்தது என்பதைப் பகிருங்கள்...',
      submitBtn: 'விமர்சனத்தை வெளியிடுக',
      submitting: 'வெளியிடுகிறது...',
      publishedSuccess: 'நன்றி! உங்கள் விமர்சனம் வெளியிடப்பட்டது.',
      verifyToSyncNotice:
        'உங்கள் உலாவியில் சேமிக்கப்பட்டது. அனைவரும் பார்க்க மின்னஞ்சலை உறுதிப்படுத்தவும்.',
      errCommentShort: 'தயவுசெய்து குறைந்தது 5 எழுத்துகள் கொண்ட கருத்தை எழுதவும்.',
      errGeneric: 'விமர்சனத்தை வெளியிட முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      deleteReview: 'நீக்கு',
      ratingLabels: ['சாதாரணம்', 'பரவாயில்லை', 'நன்று', 'மிக நன்று', 'அற்புதம் · 5 நட்சத்திரம்'],
    },
    cta: {
      kicker: 'முன்பதிவு & விருந்தோம்பல்',
      heading: 'உங்கள் சிறந்த பயணம் இங்கே தொடங்குகிறது',
      subtitle:
        'யாழ் எம்பயர் ஹோட்டலில் சுகம், நேர்த்தி மற்றும் மறக்க முடியாத விருந்தோம்பலை அனுபவியுங்கள்.',
      button: 'தங்குமிடத்தை முன்பதிவு செய்க',
    },
    contact: {
      kicker: 'உதவி மையம் & இடம்',
      title: 'எம்முடன் தொடர்பு கொள்ளுங்கள்',
      subtitle:
        'அறை முன்பதிவு, விமான நிலைய போக்குவரத்து, திருமண நிகழ்வுகள் மற்றும் யாழ்ப்பாண சுற்றுலா ஏற்பாடுகளுக்கு எம்மைத் தொடர்பு கொள்ளவும்.',
      directInfo: 'நேரடி ஹோட்டல் தகவல்கள்',
      whatsappBtn: 'WhatsApp முன்பதிவு',
      whatsappLabel: 'WhatsApp',
      sendInquiry: 'விசாரணை அனுப்புக',
      fullName: 'முழுப் பெயர் *',
      emailAddress: 'மின்னஞ்சல் முகவரி *',
      phoneOptional: 'தொலைபேசி / WhatsApp (விருப்பம்)',
      message: 'செய்தி *',
      submit: 'செய்தி அனுப்புக',
      receivedTitle: 'உங்கள் செய்தி பெறப்பட்டது',
      hotelLocation: 'ஹோட்டல் அமைவிடம்',
      openGoogleMaps: 'Google Maps-இல் திறக்கவும்',
    },
    footer: {
      tagline:
        'நல்லூர், யாழ்ப்பாணத்தின் அமைதியான சூழலில் தமிழ் பாரம்பரியமும் நவீன ஐந்து நட்சத்திர விருந்தோம்பலும் இணையும் இடம்.',
      explore: 'பகுதிகள்',
      reservationsAddress: 'முன்பதிவு & முகவரி',
      bookStay: 'முன்பதிவு செய்க',
      rights: 'யாழ் எம்பயர் ஹோட்டல், யாழ்ப்பாணம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      quarter: 'நல்லூர் பாரம்பரியப் பகுதி · வட இலங்கை',
      backToTop: 'மேலே செல்லவும்',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp முன்பதிவு',
      bookingMessage:
        'வணக்கம் யாழ் எம்பயர் ஹோட்டல், அறை முன்பதிவு குறித்து விசாரிக்க விரும்புகிறேன்.',
    },
    auth: {
      gateKicker: 'விருந்தினர் நுழைவு',
      gateTitle: 'யாழ் எம்பயருக்கு நல்வரவு',
      gateSubtitle:
        'எமது அறைகளைப் பார்வையிடவும் முன்பதிவு செய்யவும் Google, Facebook அல்லது மின்னஞ்சல் மூலம் உள்நுழையுங்கள்.',
      continueGoogle: 'Google மூலம் தொடரவும்',
      continueFacebook: 'Facebook மூலம் தொடரவும்',
      orEmail: 'அல்லது மின்னஞ்சல் மூலம்',
      signInTab: 'உள்நுழைக',
      signUpTab: 'புதிய கணக்கு',
      fullNameLabel: 'முழுப் பெயர்',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      passwordLabel: 'கடவுச்சொல்',
      forgotPassword: 'கடவுச்சொல் மறந்துவிட்டதா?',
      signInEmailBtn: 'மின்னஞ்சல் மூலம் உள்நுழைக',
      createAccountBtn: 'விருந்தினர் கணக்கை உருவாக்குக',
      signingIn: 'உள்நுழைகிறது...',
      resetSent: 'கடவுச்சொல் மீட்டமைப்பு இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டது.',
      errFillFields: 'தயவுசெய்து மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.',
      errFillName: 'புதிய கணக்கிற்கு உங்கள் முழுப் பெயரை உள்ளிடவும்.',
      errEnterEmailForReset: 'முதலில் மேலே உங்கள் மின்னஞ்சல் முகவரியை உள்ளிடவும்.',
      errPopupClosed: 'உள்நுழைவு சாளரம் முழுமையடைவதற்கு முன் மூடப்பட்டது.',
      errProviderDisabled:
        'இந்த உள்நுழைவு முறை Firebase Console Authentication அமைப்புகளில் இன்னும் இயக்கப்படவில்லை.',
      errInvalidCreds: 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.',
      errEmailInUse: 'இந்த மின்னஞ்சலில் ஏற்கனவே கணக்கு உள்ளது. தயவுசெய்து உள்நுழையவும்.',
      errWeakPassword: 'குறைந்தது 6 எழுத்துகள் கொண்ட வலுவான கடவுச்சொல்லைப் பயன்படுத்தவும்.',
      errAccountExistsDiff: 'இந்த மின்னஞ்சல் மற்றொரு உள்நுழைவு முறையில் பதிவு செய்யப்பட்டுள்ளது.',
      errPopupBlocked: 'உள்நுழைய உங்கள் உலாவியில் Popups-ஐ அனுமதிக்கவும்.',
      errGeneric: 'உள்நுழைய முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
      myReservations: 'எனது முன்பதிவுகள்',
      signOut: 'வெளியேறு',
      verifyEmailBanner:
        'உங்கள் முன்பதிவுகளைச் சேமிக்க மின்னஞ்சலுக்கு அனுப்பப்பட்ட இணைப்பைக் கிளிக் செய்து உறுதிப்படுத்தவும்.',
      resendVerification: 'உறுதிப்படுத்தல் மின்னஞ்சலை மீண்டும் அனுப்புக',
      refreshStatus: 'நிலையைப் புதுப்பிக்கவும்',
      verificationSent: 'உறுதிப்படுத்தல் மின்னஞ்சல் அனுப்பப்பட்டது.',
      loadingStays: 'முன்பதிவுகள் ஏற்றப்படுகின்றன...',
      noStaysYet: 'உங்களிடம் சேமிக்கப்பட்ட முன்பதிவுகள் இல்லை.',
      bookFirstStay: 'தங்குமிடத்தை முன்பதிவு செய்க',
      statusRequested: 'கோரப்பட்டது',
      statusCancelled: 'ரத்து செய்யப்பட்டது',
      cancelStay: 'ரத்து செய்',
    },
  },
  si: {
    langName: 'සිංහල',
    nav: {
      home: 'මුල් පිටුව',
      about: 'අප ගැන',
      rooms: 'කාමර සහ සූට්',
      facilities: 'පහසුකම්',
      gallery: 'ඡායාරූප',
      dining: 'භෝජනාගාරය',
      reviews: 'සමාලෝචන',
      contact: 'අමතන්න',
      bookNow: 'වෙන්කරවා ගන්න',
    },
    hero: {
      kicker: 'යාපනය · උතුරු ශ්‍රී ලංකාව',
      heading: 'යාපනයේ අභිමානවත් සුන්දරත්වය අත්විඳින්න',
      subtitle: 'දමිළ උරුමය සහ නවීන සුඛෝපභෝගීත්වය හමුවන තැන',
      exploreRooms: 'අපගේ කාමර බලන්න',
      bookStay: 'නවාතැන වෙන්කරවා ගන්න',
      discover: 'ගවේෂණය කරන්න',
    },
    about: {
      kicker: 'අපගේ උරුමය සහ සත්කාරය',
      title: 'යාපනයේ සදාතනික අභිමානයෙන් සුසැදි නවාතැන',
      p1: 'සංගම් සාහිත්‍යයේ වර්ණනා කරන ලද පූජනීය යාළ් වීණාව නමින් නම් කරන ලද යාළ් එම්පයර් හෝටලය, යාපනයේ නල්ලූර් කෝවිල් පාරේ පිහිටි සුඛෝපභෝගී තරු පහේ හෝටලයකි.',
      p2: 'සෑම ආරුක්කුවක්ම, කැටයම් කළ දැව කුළුණු සහ හිරු එළිය වැටෙන මිදුල උතුරු ශ්‍රී ලංකාවේ සාම්ප්‍රදායික ආගන්තුක සත්කාරය විදහා දක්වයි.',
      p3: 'තේක්ක දැවයෙන් නිමවූ නිස්කලංක කාමරවල සිට සාම්ප්‍රදායික යාපනයේ රසැති ආහාර දක්වා නවීන පහසුකම් සහ සංස්කෘතික උරුමය අපි එක් කරන්නෙමු.',
      stat1Label: 'සූට් කාමර',
      stat2Label: 'යාපනයේ සත්කාරය',
      stat3Label: 'නල්ලූර් කෝවිලට',
    },
    rooms: {
      kicker: 'නවාතැන් පහසුකම්',
      title: 'කාමර සහ සුඛෝපභෝගී සූට්',
      subtitle:
        'රාජකීය තේක්ක දැව, පිත්තල උපාංග සහ නිස්කලංක උද්‍යාන දර්ශන සහිතව සෑම කාමරයක්ම නිර්මාණය කර ඇත.',
      ratesIn: 'මුදල් ඒකකය:',
      updatePhotos: 'හෝටල් සහ කාමර ඡායාරූප යාවත්කාලීන කරන්න',
      perNight: '/ රාත්‍රියකට',
      includedFacilities: 'ඇතුළත් පහසුකම්',
      viewDetails: 'විස්තර බලන්න',
      view360: '360° දසුන',
      bookNow: 'වෙන්කරවා ගන්න',
      filterAll: 'සියල්ල',
      filterSuites: 'සුඛෝපභෝගී සූට්',
      filterDeluxe: 'උද්‍යාන කාමර',
      filterFamily: 'පවුල් (3 දෙනෙකු)',
      filterOutdoor: 'බැල්කනි සහ මිදුල',
      amenityAll: 'සියලු පහසුකම්',
      amenityBalconyTerrace: 'බැල්කනි / මිදුල',
      amenityRoomService24h: 'පැය 24 සේවාව',
      amenityWorkspace: 'වැඩ මේසය',
      sortLabel: 'පෙළගැස්ම',
      sortRecommended: 'නිර්දේශිත',
      sortPriceAsc: 'අඩු මිල සිට',
      sortPriceDesc: 'වැඩි මිල සිට',
      sortSizeDesc: 'විශාලත්වය අනුව',
      showingCount: 'කාමර පෙන්වයි',
      resetFilters: 'පෙරහන් යළි සකසන්න',
      noMatches: 'මෙම පෙරහන් සඳහා ගැලපෙන කාමර හමු නොවීය.',
      tourBadge: '360° අතථ්‍ය දසුන',
      tourHint: '360° වටපිටාව බැලීමට අදින්න · විශාලනය කිරීමට scroll කරන්න',
      tourAutoRotate: 'ස්වයංක්‍රීය චාරිකාව',
      tourPause: 'විරාමය',
      tourResetView: 'යළි සකසන්න',
      tourZoomIn: 'විශාල කරන්න',
      tourZoomOut: 'කුඩා කරන්න',
      tourHideHud: 'පාලක සඟවන්න',
      tourShowHud: 'පාලක පෙන්වන්න',
      tourBookSuite: 'මෙම කාමරය වෙන්කරන්න',
    },
    facilities: {
      kicker: 'තහවුරු කළ පහසුකම්',
      title: 'හෝටල් පහසුකම් සහ සේවාවන්',
      subtitle:
        'අමුතසුරබි භෝජනාගාරය, පිහිනුම් තටාකය, ව්‍යායාම ශාලාව, රථගාල සහ වෑන් හා කාර් ගුවන් තොටුපළ ප්‍රවාහන සේවා ඡායාරූප නැරඹීමට ඕනෑම පහසුකමක් ක්ලික් කරන්න.',
      clickHint: 'ඡායාරූප සහ විස්තර බැලීමට ඕනෑම පහසුකමක් ක්ලික් කරන්න',
      viewPhotos: 'ඡායාරූප බලන්න',
      amuthasurabiBrand: 'අමුතසුරබි · යාළ් එම්පයර් හෝටලයේ ප්‍රධාන භෝජනාගාරය',
      hoursLabel: 'වේලාවන්',
      highlightsLabel: 'ප්‍රධාන විශේෂාංග',
      reserveRestaurantBtn: 'අමුතසුරබි හි මේසයක් වෙන්කරන්න',
      bookTransferBtn: 'ගුවන් තොටුපළ ප්‍රවාහනය වෙන්කරන්න',
      bookTourBtn: 'සංචාරය සහ මාර්ගෝපදේශකයෙකු වෙන්කරන්න',
      closeBtn: 'වසන්න',
    },
    theme: {
      lightLabel: 'ආලෝක',
      darkLabel: 'අඳුරු',
      switchToDark: 'අඳුරු මාදිලියට මාරු වන්න',
      switchToLight: 'ආලෝක මාදිලියට මාරු වන්න',
    },
    gallery: {
      kicker: 'ඡායාරූප එකතුව',
      title: 'යාළ් එම්පයර් ගැලරිය',
      subtitle:
        'පහන් එළියෙන් බබළන මැද මිදුල, තේක්ක දැව කාමර සහ යාපනයේ භෝජන අත්දැකීම් නරඹන්න.',
      all: 'සියල්ල',
    },
    dining: {
      kicker: 'ආහාර සංස්කෘතිය',
      title: 'යාළ් රාජකීය භෝජනාගාරය',
      subtitle:
        'යාපනයේ අව්‍යාජ රසයන් අත්විඳින්න. සාම්ප්‍රදායික කකුළු කරිය, ආප්ප සහ තල් නිෂ්පාදන පිත්තල භාජනවල පිළිගන්වනු ලැබේ.',
      reserveTable: 'මේසයක් වෙන්කරවා ගන්න',
      bannerCaption: 'නැවුම් යාපනයේ කකුළුවන් · බැදපු කුළුබඩු · තල් රසකැවිලි',
    },
    reviews: {
      kicker: 'ආගන්තුක අදහස්',
      title: 'අපගේ ආගන්තුකයන්ගේ සුබපැතුම්',
      subtitle:
        'යාළ් එම්පයර් හෝටලයේ නවාතැන් ගත් අමුත්තන්ගේ අත්දැකීම් කියවා ඔබේ අදහසද එක් කරන්න.',
      averageLabel: 'විශිෂ්ට ඇගයීම',
      totalReviewsSuffix: 'ආගන්තුක සමාලෝචන',
      verifiedBadge: 'තරු 5 සත්කාරය',
      formTitle: 'ඔබගේ සමාලෝචනය ලියන්න',
      formSubtitle:
        'යාපනයේ ඔබ ගතකළ කාලය හෝ භෝජන අත්දැකීම අනෙකුත් අමුත්තන් සමඟ බෙදාගන්න.',
      ratingLabel: 'ඔබේ ඇගයීම',
      nameLabel: 'ඔබේ නම *',
      locationLabel: 'නගරය / රට',
      locationPlaceholder: 'උදා: කොළඹ, ශ්‍රී ලංකාව',
      stayTypeLabel: 'කාමරය හෝ අත්දැකීම',
      commentLabel: 'ඔබේ අදහස *',
      commentPlaceholder:
        'යාළ් එම්පයර් හෝටලයේ ඔබගේ අත්දැකීම පිළිබඳව සඳහන් කරන්න...',
      submitBtn: 'සමාලෝචනය පළ කරන්න',
      submitting: 'පළ වෙමින් පවතී...',
      publishedSuccess: 'ස්තූතියි! ඔබගේ සමාලෝචනය පළ කරන ලදී.',
      verifyToSyncNotice:
        'ඔබගේ බ්‍රවුසරයේ සුරැකිණි. සියලු දෙනාට පෙනෙන ලෙස පළ කිරීමට විද්‍යුත් තැපෑල තහවුරු කරන්න.',
      errCommentShort: 'කරුණාකර අවම වශයෙන් අක්ෂර 5 ක් වත් ඇතුළත් කරන්න.',
      errGeneric: 'සමාලෝචනය පළ කළ නොහැක. නැවත උත්සාහ කරන්න.',
      deleteReview: 'ඉවත් කරන්න',
      ratingLabels: ['දුර්වලයි', 'සාමාන්‍යයි', 'හොඳයි', 'ඉතා හොඳයි', 'අතිවිශිෂ්ටයි · තරු 5'],
    },
    cta: {
      kicker: 'වෙන්කිරීම් සහ සත්කාරය',
      heading: 'ඔබගේ පරිපූර්ණ නවාතැන මෙතැනින් ඇරඹේ',
      subtitle:
        'යාළ් එම්පයර් හෝටලයේ සුවපහසුව, අලංකාරය සහ අමතක නොවන ආගන්තුක සත්කාරය අත්විඳින්න.',
      button: 'නවාතැන වෙන්කරවා ගන්න',
    },
    contact: {
      kicker: 'සේවා මධ්‍යස්ථානය සහ පිහිටීම',
      title: 'අප හා සම්බන්ධ වන්න',
      subtitle:
        'කාමර වෙන්කරවා ගැනීම්, ගුවන් තොටුපළ ප්‍රවාහන, මංගල උත්සව සහ යාපනයේ සංචාර සඳහා අප හා එක්වන්න.',
      directInfo: 'හෝටල් තොරතුරු',
      whatsappBtn: 'WhatsApp හරහා අමතන්න',
      whatsappLabel: 'WhatsApp',
      sendInquiry: 'පණිවිඩයක් යවන්න',
      fullName: 'සම්පූර්ණ නම *',
      emailAddress: 'විද්‍යුත් තැපෑල *',
      phoneOptional: 'දුරකථන / WhatsApp (විකල්ප)',
      message: 'පණිවිඩය *',
      submit: 'පණිවිඩය යවන්න',
      receivedTitle: 'පණිවිඩය ලැබුණි',
      hotelLocation: 'හෝටලයේ පිහිටීම',
      openGoogleMaps: 'Google Maps හි විවෘත කරන්න',
    },
    footer: {
      tagline:
        'යාපනයේ නල්ලූර් හි නිස්කලංක පරිසරයේ දමිළ සංස්කෘතික උරුමය සහ නවීන තරු පහේ ආගන්තුක සත්කාරය හමුවන තැන.',
      explore: 'පිටු',
      reservationsAddress: 'වෙන්කිරීම් සහ ලිපිනය',
      bookStay: 'වෙන්කරවා ගන්න',
      rights: 'යාළ් එම්පයර් හෝටලය, යාපනය. සියලු හිමිකම් ඇවිරිණි.',
      quarter: 'නල්ලූර් උරුම කලාපය · උතුරු ශ්‍රී ලංකාව',
      backToTop: 'ඉහළට යන්න',
    },
    whatsapp: {
      floatingLabel: 'WhatsApp වෙන්කිරීම්',
      bookingMessage:
        'ආයුබෝවන් යාළ් එම්පයර් හෝටලය, කාමරයක් වෙන්කරවා ගැනීම පිළිබඳව විමසීමට කැමැත්තෙමි.',
    },
    auth: {
      gateKicker: 'ආගන්තුක පිවිසුම',
      gateTitle: 'යාළ් එම්පයර් වෙත සාදරයෙන් පිළිගනිමු',
      gateSubtitle:
        'අපගේ කාමර නැරඹීමට සහ නවාතැන් වෙන්කරවා ගැනීමට Google, Facebook හෝ විද්‍යුත් තැපෑලෙන් පිවිසෙන්න.',
      continueGoogle: 'Google සමඟ ඉදිරියට යන්න',
      continueFacebook: 'Facebook සමඟ ඉදිරියට යන්න',
      orEmail: 'හෝ විද්‍යුත් තැපෑලෙන්',
      signInTab: 'පිවිසෙන්න',
      signUpTab: 'ගිණුමක් සාදන්න',
      fullNameLabel: 'සම්පූර්ණ නම',
      emailLabel: 'විද්‍යුත් තැපෑල',
      passwordLabel: 'මුරපදය',
      forgotPassword: 'මුරපදය අමතකද?',
      signInEmailBtn: 'විද්‍යුත් තැපෑලෙන් පිවිසෙන්න',
      createAccountBtn: 'ගිණුම සාදන්න',
      signingIn: 'පිවිසෙමින් පවතී...',
      resetSent: 'මුරපදය යළි සැකසීමේ සබැඳිය ඔබගේ විද්‍යුත් තැපෑලට යවන ලදී.',
      errFillFields: 'කරුණාකර විද්‍යුත් තැපෑල සහ මුරපදය ඇතුළත් කරන්න.',
      errFillName: 'ගිණුමක් සෑදීමට ඔබගේ සම්පූර්ණ නම ඇතුළත් කරන්න.',
      errEnterEmailForReset: 'පළමුව ඉහතින් ඔබගේ විද්‍යුත් තැපැල් ලිපිනය ඇතුළත් කරන්න.',
      errPopupClosed: 'පිවිසුම් කවුළුව සම්පූර්ණ වීමට පෙර වැසී ගියේය.',
      errProviderDisabled:
        'මෙම පිවිසුම් ක්‍රමය Firebase Console Authentication හි තවම සක්‍රිය කර නොමැත.',
      errInvalidCreds: 'වැරදි විද්‍යුත් තැපෑලක් හෝ මුරපදයකි.',
      errEmailInUse: 'මෙම විද්‍යුත් තැපෑලෙන් ගිණුමක් දැනටමත් පවතී. කරුණාකර පිවිසෙන්න.',
      errWeakPassword: 'අවම වශයෙන් අක්ෂර 6 ක ශක්තිමත් මුරපදයක් තෝරන්න.',
      errAccountExistsDiff: 'මෙම විද්‍යුත් තැපෑල වෙනත් පිවිසුම් ක්‍රමයකින් ලියාපදිංචි වී ඇත.',
      errPopupBlocked: 'පිවිසීමට කරුණාකර Popups සඳහා අවසර දෙන්න.',
      errGeneric: 'පිවිසීම සම්පූර්ණ කළ නොහැක. නැවත උත්සාහ කරන්න.',
      myReservations: 'මගේ වෙන්කිරීම්',
      signOut: 'පිටවන්න',
      verifyEmailBanner:
        'ඔබගේ වෙන්කිරීම් සුරැකීමට විද්‍යුත් තැපෑලට එවූ සබැඳිය හරහා ගිණුම තහවුරු කරන්න.',
      resendVerification: 'තහවුරු කිරීමේ ඊමේල් නැවත යවන්න',
      refreshStatus: 'තත්ත්වය යාවත්කාලීන කරන්න',
      verificationSent: 'තහවුරු කිරීමේ ඊමේල් පණිවිඩය යවන ලදී.',
      loadingStays: 'ඔබගේ වෙන්කිරීම් පූරණය වෙමින් පවතී...',
      noStaysYet: 'ඔබට තවම සුරැකි වෙන්කිරීම් නොමැත.',
      bookFirstStay: 'නවාතැන වෙන්කරවා ගන්න',
      statusRequested: 'ඉල්ලුම් කරන ලදී',
      statusCancelled: 'අවලංගු කරන ලදී',
      cancelStay: 'අවලංගු කරන්න',
    },
  },
};
