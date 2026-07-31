export type CategoryType = 
  | 'All' 
  | 'Wedding' 
  | 'Pre Wedding' 
  | 'Couple Shoot' 
  | 'Haldi' 
  | 'Mehendi' 
  | 'Reception' 
  | 'Drone' 
  | 'Golden Hour' 
  | 'Night';

export interface GalleryItem {
  id: string;
  title: string;
  couple: string;
  location: string;
  category: CategoryType;
  imageUrl: string;
  photographerNote?: string;
  year: string;
  tags: string[];
  featured?: boolean;
  aspectRatio?: 'portrait' | 'landscape' | 'square' | 'tall';
}

export interface WeddingStory {
  id: string;
  title: string;
  coupleName: string;
  date: string;
  location: string;
  venue: string;
  coverImage: string;
  galleryImages: string[];
  description: string;
  storyQuote: string;
  videoTrailerUrl?: string;
  stats: {
    photosTaken: number;
    guestCount: number;
    hoursCaptured: number;
  };
}

export interface WeddingFilm {
  id: string;
  title: string;
  couple: string;
  location: string;
  releaseYear: string;
  duration: string;
  posterUrl: string;
  videoUrl: string; // embed or video src
  category: 'Teaser' | 'Full Film' | 'Highlights' | 'Drone';
  description: string;
  views: string;
  featured?: boolean;
  trending?: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  priceINR: string;
  priceUSD: string;
  popular?: boolean;
  royalTier?: boolean;
  features: string[];
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  coupleName: string;
  location: string;
  weddingDate: string;
  quote: string;
  storySnippet: string;
  rating: number;
  coverImage: string;
  featuredInVogue?: boolean;
  videoReviewUrl?: string;
}

export interface BookingFormData {
  // Step 1
  clientName: string;
  partnerName: string;
  email: string;
  phone: string;
  instagramHandle: string;
  // Step 2
  weddingDate: string;
  endDate: string;
  venueName: string;
  locationCity: string;
  guestCount: string;
  // Step 3
  services: {
    photography: boolean;
    cinematography: boolean;
    preWedding: boolean;
    droneCoverage: boolean;
    luxuryAlbums: boolean;
    liveStreaming: boolean;
  };
  // Step 4
  budgetRange: string;
  howDidYouHear: string;
  specialRequests: string;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  clientName: string;
  partnerName: string;
  email: string;
  phone: string;
  weddingDate: string;
  locationCity: string;
  venueName: string;
  services: string[];
  budgetRange: string;
  estimatedQuoteINR: number;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdDate: string;
  assignedPhotographer?: string;
}

export interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
  status: 'New' | 'Replied' | 'Archived';
  receivedAt: string;
  priority: 'High' | 'Medium' | 'Normal';
}

export interface ClientPortalAccount {
  clientCode: string;
  coupleName: string;
  weddingDate: string;
  venue: string;
  coverImage: string;
  editingStatus: 'Raw Import' | 'Culling' | 'Color Grading' | 'Album Proofing' | 'Delivered';
  progressPercentage: number;
  totalPhotos: number;
  deliveredPhotosCount: number;
  favoritePhotoIds: string[];
  cullingPhotos: { id: string; url: string; title: string; category: string }[];
  filmVideoUrl: string;
  remainingBalanceINR: number;
  invoiceUrl?: string;
}
