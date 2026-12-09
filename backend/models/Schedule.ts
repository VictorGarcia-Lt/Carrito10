export interface OpeningHours {
  daysLabel: string;
  openHour: number; // 24h format, e.g. 19
  closeHour: number; // 24h format next day, e.g. 2 (02:00 AM)
  formattedRange: string;
  timezone: string;
}

export interface ScheduleStatus {
  isOpen: boolean;
  label: string;
  hoursLabel: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  estimatedMinutes: string;
}

export interface SpotLocationInfo {
  brandName: string;
  address: string;
  neighborhood: string;
  city: string;
  coordinatesLabel: string;
  googleMapsUrl: string;
  whatsappPhone: string;
  instagramHandle: string;
  hours: OpeningHours;
  deliveryZones: DeliveryZone[];
}

export interface CustomerReview {
  id: string;
  authorName: string;
  authorRole: string;
  neighborhood: string;
  orderedItem: string;
  quote: string;
  rating: number;
}
