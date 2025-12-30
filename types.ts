
export interface WeddingConfig {
  brideName: string;
  groomName: string;
  brideFullName: string;
  groomFullName: string;
  weddingDate: string; // ISO String
  receptionTime: string;
  ceremonyTime: string;
  locationName: string;
  locationAddress: string;
  googleMapsUrl: string;
  musicUrl: string;
  galleryImages: string[];
}

export interface RSVP {
  id: string;
  name: string;
  guests: number;
  status: 'hadir' | 'tidak_hadir';
  wish: string;
  createdAt: string;
}

export interface AppState {
  config: WeddingConfig;
  rsvps: RSVP[];
}
