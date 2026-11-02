export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  county: 'Lorain' | 'Cuyahoga' | 'Erie';
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  propertyType: 'Single Family' | 'Townhouse' | 'Condo' | 'Lakefront' | 'Ranch';
  yearBuilt: number;
  imageUrl: string;
  images: string[];
  description: string;
  features: string[];
  mlsNumber: string;
  status: 'Active' | 'Pending' | 'Just Listed';
  garage: number;
  lotSize: string;
  hoaFee: number;
  annualTax: number;
  vibeScore: {
    lakeLife: number;
    familyFriendly: number;
    walkability: number;
    quietSanctuary: number;
  };
}

export interface NeighborhoodInfo {
  id: string;
  name: string;
  county: string;
  tagline: string;
  medianPrice: number;
  highlights: string[];
  lifestyle: string;
  imageUrl: string;
}

export interface FilterState {
  searchQuery: string;
  city: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: string;
  bathrooms: string;
  sortBy: 'price-asc' | 'price-desc' | 'newest' | 'sqft';
}

export interface ShowingRequest {
  propertyId?: string;
  propertyTitle?: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  buyerStatus: 'Pre-Approved' | 'Paying Cash' | 'First-time Buyer' | 'Looking to Sell First';
}
