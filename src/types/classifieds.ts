export type ClassifiedAdType = "contractor_service" | "job_request" | "materials";

export type ClassifiedStatus = "pending" | "approved" | "rejected" | "expired";

export interface CalculatorSnapshot {
  calculatorSlug: string;
  calculatorTitle: string;
  sizeLabel: string;
  materialLabel: string;
  estimatedLow: number;
  estimatedHigh: number;
  locationLabel: string;
}

export interface BeforeAfterProof {
  beforeImage: string;
  afterImage: string;
  caption?: string;
}

export interface ClassifiedListing {
  id: string;
  adType: ClassifiedAdType;
  categorySlug: string;
  stateSlug: string;
  city: string;
  zipCode?: string;
  serviceRadiusMiles?: number;
  title: string;
  description: string;
  priceMin: number;
  priceMax: number;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  licenseNumber?: string;
  licenseDocUrl?: string;
  isFeatured: boolean;
  isVerifiedPro: boolean;
  isSold?: boolean;
  priceReduced?: boolean;
  openThisWeek?: boolean;
  viewsCount?: number;
  inquiriesCount?: number;
  status: ClassifiedStatus;
  createdAt: string;
  expiresAt: string;
  images?: string[];
  beforeAfter?: BeforeAfterProof;
  calculatorSnapshot?: CalculatorSnapshot;
}

export interface ClassifiedInquiry {
  id: string;
  listingId: string;
  senderName: string;
  senderEmail: string;
  senderPhone?: string;
  message: string;
  createdAt: string;
}

export interface ListingReport {
  id: string;
  listingId: string;
  listingTitle: string;
  reason: string;
  note?: string;
  createdAt: string;
  resolved?: boolean;
}

export interface JobAlertSubscription {
  id: string;
  email: string;
  categorySlug: string;
  stateSlug: string;
  createdAt: string;
}

export interface QuoteBroadcast {
  id: string;
  categorySlug: string;
  stateSlug: string;
  zipCode?: string;
  homeownerName: string;
  homeownerEmail: string;
  homeownerPhone?: string;
  snapshot: CalculatorSnapshot;
  routedToNames: string[];
  createdAt: string;
}
