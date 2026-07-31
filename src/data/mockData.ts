import { GalleryItem, WeddingStory, WeddingFilm, PackageItem, Testimonial, BookingRecord, InquiryRecord, ClientPortalAccount } from '../types';

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Sunset Vows at Taj Lake Palace',
    couple: 'Rohan & Ananya',
    location: 'Udaipur, Rajasthan',
    category: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
    photographerNote: 'Golden hour silhouette framing the royal emerald mandates against Lake Pichola.',
    year: '2025',
    tags: ['Royal Wedding', 'Udaipur', 'Sunset', 'Candid'],
    featured: true,
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-2',
    title: 'Heritage Emerald Lehenga Elegance',
    couple: 'Ananya Sharma',
    location: 'Jaipur City Palace',
    category: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
    photographerNote: 'Editorial portrait emphasizing silk embroidery details and antique polki jewelry.',
    year: '2025',
    tags: ['Bridal Portrait', 'Fashion', 'Jaipur', 'Editorial'],
    featured: true,
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-3',
    title: 'Bargain of Flowers & Organic Haldi',
    couple: 'Dev & Meera',
    location: 'Rambagh Palace, Jaipur',
    category: 'Haldi',
    imageUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    photographerNote: 'High-speed capture of marigold petals showered in slow-motion light.',
    year: '2025',
    tags: ['Haldi Rituals', 'Marigold', 'Joy', 'Action'],
    featured: false,
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-4',
    title: 'A Twilight Reverie in Florence',
    couple: 'Kabir & Natasha',
    location: 'Villa Cora, Florence, Italy',
    category: 'Pre Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    photographerNote: 'Cinematic romance framed by Renaissance arches and warm Tuscan glows.',
    year: '2024',
    tags: ['Destination Wedding', 'Florence', 'Cinematic', 'Sunset'],
    featured: true,
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-5',
    title: 'Aerial Symphony of Royal Vows',
    couple: 'Siddharth & Tara',
    location: 'Umaid Bhawan Palace, Jodhpur',
    category: 'Drone',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
    photographerNote: 'Drone 4K perspective revealing symmetrical courtyards and fireworks display.',
    year: '2025',
    tags: ['Drone 4K', 'Aerial', 'Jodhpur', 'Royal Setup'],
    featured: true,
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-6',
    title: 'Henna Whispers in Royal Courtyard',
    couple: 'Priya & Arjun',
    location: 'Alila Fort Bishangarh',
    category: 'Mehendi',
    imageUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=85',
    photographerNote: 'Macro shot of intricate bridal henna lit by vintage brass lamps.',
    year: '2025',
    tags: ['Mehendi', 'Details', 'Lighting', 'Cultural'],
    featured: false,
    aspectRatio: 'tall'
  },
  {
    id: 'gal-7',
    title: 'The Grand Starlight Reception',
    couple: 'Vikram & Radhika',
    location: 'Taj Mahal Palace, Mumbai',
    category: 'Reception',
    imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1600&q=85',
    photographerNote: 'Red carpet grandeur featuring crystal chandeliers and champagne toasts.',
    year: '2024',
    tags: ['Glamour', 'Reception', 'Mumbai', 'Night'],
    featured: true,
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-8',
    title: 'Whispers at Midnight under Palm Lights',
    couple: 'Varun & Sanjana',
    location: 'St. Regis Goa Resort',
    category: 'Night',
    imageUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85',
    photographerNote: 'Dramatic low-light off-camera flash sculpting the intimate glance.',
    year: '2025',
    tags: ['Night Portrait', 'Goa', 'Beach Romance'],
    featured: false,
    aspectRatio: 'portrait'
  },
  {
    id: 'gal-9',
    title: 'Golden Hour Embrace on Arabian Sea',
    couple: 'Karan & Pooja',
    location: 'Taj Exotica, Goa',
    category: 'Golden Hour',
    imageUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1600&q=85',
    photographerNote: 'Warm golden sunlight reflecting off ocean ripples in natural flow.',
    year: '2025',
    tags: ['Golden Hour', 'Goa', 'Romantic'],
    featured: true,
    aspectRatio: 'landscape'
  },
  {
    id: 'gal-10',
    title: 'Intimate Couple Portraiture',
    couple: 'Aarav & Diya',
    location: 'Samode Palace, Rajasthan',
    category: 'Couple Shoot',
    imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85',
    photographerNote: 'Timeless Vogue editorial style composition in hand-painted mirror room.',
    year: '2025',
    tags: ['Editorial', 'Mirror Palace', 'Vogue'],
    featured: false,
    aspectRatio: 'portrait'
  }
];

export const WEDDING_STORIES: WeddingStory[] = [
  {
    id: 'story-1',
    title: 'The Royal Lake Symphony',
    coupleName: 'Rohan & Ananya Singhania',
    date: 'November 18, 2024',
    location: 'Udaipur, Rajasthan',
    venue: 'Taj Lake Palace & Jagmandir Island',
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Set amidst the serene waters of Lake Pichola, Rohan and Ananya hosted a three-day royal celebration. Prem Bhise Photo & Films captured every subtle glance, royal procession, and emotional farewell with cinematic precision.',
    storyQuote: '"Prem and his team did not just take photos; they bottled up the pure emotion and magic of our wedding into everlasting frames."',
    videoTrailerUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // fallback embed
    stats: {
      photosTaken: 4200,
      guestCount: 650,
      hoursCaptured: 48
    }
  },
  {
    id: 'story-2',
    title: 'Tuscan Romance at Villa Cora',
    coupleName: 'Kabir & Natasha Mehta',
    date: 'June 04, 2025',
    location: 'Florence, Italy',
    venue: 'Villa Cora & Chianti Vineyard',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'An intimate destination affair bringing together Indian heritage and Italian splendor under the Tuscan sun. Every frame exhales romance and effortless high fashion.',
    storyQuote: '"Looking through our album feels like reading a luxury Vogue magazine created exclusively about our love."',
    stats: {
      photosTaken: 3100,
      guestCount: 180,
      hoursCaptured: 36
    }
  },
  {
    id: 'story-3',
    title: 'A Fortress of Eternal Love',
    coupleName: 'Siddharth & Tara Kapur',
    date: 'January 12, 2025',
    location: 'Jodhpur, Rajasthan',
    venue: 'Umaid Bhawan Palace',
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
    galleryImages: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'With royal elephants, traditional folk musicians, and a palace illuminated by ten thousand candles, Siddharth and Tara exchanged vows under a star-lit Jodhpur sky.',
    storyQuote: '"The cinematic video trailer had our entire family in tears. It is truly a Hollywood-grade masterpiece."',
    stats: {
      photosTaken: 5500,
      guestCount: 800,
      hoursCaptured: 60
    }
  }
];

export const WEDDING_FILMS: WeddingFilm[] = [
  {
    id: 'film-1',
    title: 'Eternity in Emerald - Rohan & Ananya',
    couple: 'Rohan & Ananya',
    location: 'Udaipur, India',
    releaseYear: '2025',
    duration: '14 mins 20 secs',
    posterUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'Full Film',
    description: 'A 4K anamorphic masterpiece documenting three magical days at Taj Lake Palace with live orchestra soundtrack.',
    views: '1.2M',
    featured: true,
    trending: true
  },
  {
    id: 'film-2',
    title: 'Tuscan Sunset Teaser - Kabir & Natasha',
    couple: 'Kabir & Natasha',
    location: 'Florence, Italy',
    releaseYear: '2025',
    duration: '3 mins 45 secs',
    posterUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'Teaser',
    description: 'A high-energy, soul-stirring cinematic trailer showcasing Chianti wine country vows.',
    views: '850K',
    featured: true,
    trending: false
  },
  {
    id: 'film-3',
    title: 'Fortress Symphony 4K Aerial Highlights',
    couple: 'Siddharth & Tara',
    location: 'Jodhpur, India',
    releaseYear: '2025',
    duration: '8 mins 10 secs',
    posterUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'Highlights',
    description: 'Dramatic drone sweeps over Umaid Bhawan Palace paired with emotional vows.',
    views: '2.1M',
    featured: true,
    trending: true
  },
  {
    id: 'film-4',
    title: 'Arabian Night Whispers - Varun & Sanjana',
    couple: 'Varun & Sanjana',
    location: 'Goa, India',
    releaseYear: '2024',
    duration: '5 mins 30 secs',
    posterUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1600&q=85',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    category: 'Drone',
    description: 'Beachside sunset ceremony filmed on Red Monstro 8K cameras.',
    views: '640K',
    featured: false,
    trending: false
  }
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'pkg-silver',
    name: 'The Heritage Silver',
    tagline: 'Ideal for intimate 1-2 day wedding celebrations & boutique events',
    priceINR: '₹3,50,000',
    priceUSD: '$4,200',
    features: [
      '2 Senior Master Photographers',
      '1 Lead Cinematographer',
      'Up to 12 Hours of Coverage / Day',
      'Unlimited High-Res Edited Digital Photos',
      '3-4 Min Cinematic Teaser Trailer'
    ],
    deliverables: [
      'Personalized Online Password-Protected Gallery',
      '1 Handcrafted Italian Leather Photo Album (40 pages)',
      'USB Gift Box with Gold Wooden Box Keepsake'
    ]
  },
  {
    id: 'pkg-gold',
    name: 'The Gold Couture',
    tagline: 'Our signature 3-day luxury wedding coverage with drone & film',
    priceINR: '₹6,50,000',
    priceUSD: '$7,800',
    popular: true,
    features: [
      'Prem Bhise Lead Photographer + 3 Senior Masters',
      '2 Lead Cinematographers (Anamorphic 4K)',
      '1 Licensed FPV Drone Pilot',
      'Full 3-Day Coverage (Haldi, Mehendi, Sangeet, Wedding, Reception)',
      'Same-Day Edit Teaser Video for Reception Display'
    ],
    deliverables: [
      '12-15 Min Cinematic Wedding Feature Film',
      '2 Fine-Art Imported Glass-Cover Photo Albums',
      '4K HDR Online Streaming Client Portal',
      'Instagram Reels & TikTok Vertical Edits (5 Reels)'
    ]
  },
  {
    id: 'pkg-royal',
    name: 'The Royal Heritage Sovereign',
    tagline: 'Ultra-exclusive, full-crew bespoke experience for grand destination weddings',
    priceINR: '₹12,00,000+',
    priceUSD: '$14,500+',
    royalTier: true,
    features: [
      'Prem Bhise Personally Directs & Shoots All Key Ceremonies',
      '8-Member Master Cinema & Photography Crew',
      '2 FPV Drone Pilots + Dual Hasselblad Medium Format Cameras',
      'Pre-Wedding Concept Film in International Destination',
      'Live Wire 4K Multicam Feed Setup for Screen Broadcasts',
      'Dedicated On-Site Photo Editor for Instant Guest Delivery'
    ],
    deliverables: [
      'Director’s Cut 25-Min Feature Documentary Film',
      '4 Deluxe Hand-Bound Royal Silk Velvet Albums',
      'AI-Powered Guest Facial Recognition Photo Portal',
      'Custom Acrylic Artwork Frame for Home Display'
    ]
  },
  {
    id: 'pkg-destination',
    name: 'The Global Destination Voyage',
    tagline: 'Custom tailored for weddings in Europe, Middle East, Bali, or Americas',
    priceINR: 'Custom Quote',
    priceUSD: 'Custom Quote',
    features: [
      'Worldwide Crew Travel & Visa Coordination Included',
      'Multi-Location Pre-Wedding Aerial Shoots',
      'Local Language Crew Translators',
      'Custom Logistics & Insurance Coverage'
    ],
    deliverables: [
      'Full RAW & Master Archive Drives',
      'Customized Coffee Table Books in Italian Silk'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    coupleName: 'Ananya & Rohan Singhania',
    location: 'Taj Lake Palace, Udaipur',
    weddingDate: 'November 2024',
    quote: 'Prem Bhise and his team did not just photograph our wedding; they created heirloom art that will be cherished by our children and grandchildren.',
    storySnippet: 'Featured in Vogue Wedding Stories 2024',
    rating: 5,
    coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    featuredInVogue: true
  },
  {
    id: 'test-2',
    coupleName: 'Natasha & Kabir Mehta',
    location: 'Villa Cora, Florence, Italy',
    weddingDate: 'June 2025',
    quote: 'Every time we watch our wedding teaser video, we get goosebumps. Prem captured the light in Tuscany with breathtaking beauty.',
    storySnippet: 'Selected as Best International Destination Wedding Video',
    rating: 5,
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    featuredInVogue: true
  },
  {
    id: 'test-3',
    coupleName: 'Tara & Siddharth Kapur',
    location: 'Umaid Bhawan Palace, Jodhpur',
    weddingDate: 'January 2025',
    quote: 'The professionalism, kindness, and discretion of the Prem Bhise team were unmatched. They felt like family while operating like top Hollywood cinematographers.',
    storySnippet: 'WedMeGood Gold Standard Award Winner',
    rating: 5,
    coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
    featuredInVogue: false
  }
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-101',
    bookingCode: 'PB-2025-089',
    clientName: 'Rohan Singhania',
    partnerName: 'Ananya Sharma',
    email: 'rohan.s@singhaniagroup.com',
    phone: '+91 98200 12345',
    weddingDate: '2025-11-20',
    locationCity: 'Udaipur',
    venueName: 'Taj Lake Palace',
    services: ['Photography', 'Cinematography', 'Drone Coverage', 'Luxury Albums'],
    budgetRange: '₹10,000,000+',
    estimatedQuoteINR: 850000,
    status: 'Confirmed',
    createdDate: '2025-07-15',
    assignedPhotographer: 'Prem Bhise (Lead)'
  },
  {
    id: 'bk-102',
    bookingCode: 'PB-2025-112',
    clientName: 'Vikram Malhotra',
    partnerName: 'Radhika Merchant',
    email: 'vikram.m@malhotra.in',
    phone: '+91 98111 98765',
    weddingDate: '2025-12-05',
    locationCity: 'Jaipur',
    venueName: 'Rambagh Palace',
    services: ['Photography', 'Cinematography', 'PreWedding', 'Drone Coverage'],
    budgetRange: '₹600,000 - ₹1,000,000',
    estimatedQuoteINR: 650000,
    status: 'Pending',
    createdDate: '2025-07-28',
    assignedPhotographer: 'Aarav Verma'
  },
  {
    id: 'bk-103',
    bookingCode: 'PB-2025-045',
    clientName: 'Dev Kapoor',
    partnerName: 'Meera Rajput',
    email: 'dev.kapoor@meera.org',
    phone: '+91 99000 54321',
    weddingDate: '2025-09-18',
    locationCity: 'Goa',
    venueName: 'Taj Exotica Resort',
    services: ['Photography', 'PreWedding'],
    budgetRange: '₹350,000 - ₹600,000',
    estimatedQuoteINR: 380000,
    status: 'Completed',
    createdDate: '2025-05-10',
    assignedPhotographer: 'Prem Bhise'
  }
];

export const INITIAL_INQUIRIES: InquiryRecord[] = [
  {
    id: 'inq-1',
    name: 'Pooja Hegde',
    email: 'pooja.h@luxuryweddings.co',
    phone: '+91 98333 44556',
    date: '2025-11-28',
    message: 'Hello Prem, we are planning a destination wedding in Lake Como, Italy. We would love to check your availability for late November 2025.',
    status: 'New',
    receivedAt: '2 hours ago',
    priority: 'High'
  },
  {
    id: 'inq-2',
    name: 'Aditya Birla',
    email: 'aditya.b@birlagroup.com',
    phone: '+91 98222 11000',
    date: '2026-01-15',
    message: 'Looking for a royal wedding photography & cinematography team for 4 days in Jodhpur. Please share availability and packages.',
    status: 'Replied',
    receivedAt: '1 day ago',
    priority: 'High'
  }
];

export const DEMO_CLIENT_PORTAL: ClientPortalAccount = {
  clientCode: 'DEMO-ROHAN-ANANYA',
  coupleName: 'Rohan & Ananya',
  weddingDate: 'November 18, 2024',
  venue: 'Taj Lake Palace, Udaipur',
  coverImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1600&q=85',
  editingStatus: 'Color Grading',
  progressPercentage: 78,
  totalPhotos: 4200,
  deliveredPhotosCount: 850,
  favoritePhotoIds: ['gal-1', 'gal-2', 'gal-5'],
  cullingPhotos: [
    { id: 'gal-1', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=85', title: 'Sunset Vows', category: 'Wedding' },
    { id: 'gal-2', url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85', title: 'Bridal Heritage', category: 'Bridal' },
    { id: 'gal-3', url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=85', title: 'Haldi Shower', category: 'Haldi' },
    { id: 'gal-4', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=85', title: 'Tuscan Sunset', category: 'Pre Wedding' },
    { id: 'gal-5', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=85', title: 'Palace Aerial', category: 'Drone' },
    { id: 'gal-6', url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=85', title: 'Mehendi Intimacy', category: 'Mehendi' }
  ],
  filmVideoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  remainingBalanceINR: 150000,
  invoiceUrl: '#invoice-download'
};
