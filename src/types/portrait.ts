export interface PortraitImage {
  src: string;
  alt: string;
}

export interface PortraitCard {
  id: string;
  mainImage: PortraitImage;
  hiddenImage: PortraitImage;
  reverse?: boolean;
  hiddenWidth?: number;
}

export interface PortraitRow {
  id: string;
  label: string;
  cards: PortraitCard[];
}