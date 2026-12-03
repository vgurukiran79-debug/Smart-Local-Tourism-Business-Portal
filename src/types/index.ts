export type DestinationCategory =
  | 'Heritage Sites'
  | 'Temples'
  | 'Nature & Waterfalls'
  | 'Adventure'
  | 'Museums'
  | 'Local Markets'
  | 'Handicrafts'
  | 'Cultural Experiences';

export type InterestTag =
  | 'Nature'
  | 'Adventure'
  | 'History'
  | 'Temples'
  | 'Culture'
  | 'Food'
  | 'Wildlife'
  | 'Photography';

export type BudgetTier = 'Budget' | 'Mid-Range' | 'Premium';

export type ArtVariant =
  | 'hampi'
  | 'mysore'
  | 'coorg'
  | 'jog'
  | 'gokarna'
  | 'badami'
  | 'belur'
  | 'halebidu'
  | 'nandi'
  | 'shivanasamudra'
  | 'kabini'
  | 'market'
  | 'handicrafts'
  | 'museum'
  | 'culture'
  | 'food'
  | 'stay'
  | 'event';

export interface ReviewItem {
  id: string;
  destinationId: string;
  destinationName: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  status: 'Published' | 'Flagged' | 'Pending';
}

export interface Destination {
  id: string;
  name: string;
  district: string;
  location: string;
  category: DestinationCategory;
  interests: InterestTag[];
  rating: number;
  reviewCount: number;
  popularity: number;
  estimatedBudget: number;
  budgetTier: BudgetTier;
  distanceKm: number;
  recommendedDays: number;
  destinationType: 'Hill Station' | 'Heritage Town' | 'Coastal' | 'Forest & Wildlife' | 'Cultural Hub';
  shortDescription: string;
  fullDescription: string;
  image?: string;
  artVariant: ArtVariant;
  gallery: Array<{ image?: string; artVariant: ArtVariant; caption: string }>;
  mainAttractions: string[];
  bestTimeToVisit: string;
  openingHours: string;
  entryFee: string;
  facilities: string[];
  travelTips: string[];
  coordinates: { lat: number; lng: number; mapX: number; mapY: number };
}

export interface TourismEvent {
  id: string;
  title: string;
  category: 'Festival' | 'Cultural Programme' | 'Local Fair' | 'Traditional Celebration' | 'Adventure Event';
  date: string;
  month: string;
  location: string;
  district: string;
  description: string;
  highlights: string[];
  timings: string;
  entryInfo: string;
  image?: string;
  artVariant: ArtVariant;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisineType: 'Traditional Karnataka' | 'Coastal Karavali' | 'Kodava Specialties' | 'Street Food' | 'Malnad Kitchen' | 'Heritage Tiffin';
  location: string;
  district: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  avgCostForTwo: number;
  popularDishes: string[];
  description: string;
  timings: string;
  image?: string;
  artVariant: ArtVariant;
}

export interface Accommodation {
  id: string;
  name: string;
  type: 'Homestay' | 'Hotel' | 'Resort' | 'Guest House' | 'Budget Stay';
  location: string;
  district: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  amenities: string[];
  description: string;
  contactPhone: string;
  image?: string;
  artVariant: ArtVariant;
}

export interface LocalBusiness {
  id: string;
  businessName: string;
  ownerName: string;
  category: 'Homestay' | 'Restaurant' | 'Local Guide' | 'Handicraft Seller';
  location: string;
  contactNumber: string;
  description: string;
  servicesOffered: string[];
  priceRange: string;
  rating: number;
  status: 'Approved' | 'Pending' | 'Rejected';
  submittedAt: string;
  image?: string;
  artVariant: ArtVariant;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  role: 'Tourist' | 'Business Owner' | 'Admin';
  status: 'Active' | 'Suspended';
  joinedDate: string;
  interests: InterestTag[];
  bio: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
}
