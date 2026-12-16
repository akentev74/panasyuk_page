export interface PlanetImage {
  src: string;
  alt: string;
}

export interface PlanetTitle {
  text: string;
  year: string;
  day?: string;
  suffix?: string;
}

export interface PlanetPhotoSet {
  ariaLabel: string;
  title: PlanetTitle;
  images: Record<string, PlanetImage | PlanetImage[]>;
}