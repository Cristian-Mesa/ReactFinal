
export interface APODResponse {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version: string;
  title: string;
  url: string;
  copyright?: string;
  thumbnail_url?: string;
}

export interface NasaImageItem {
  data: Array<{
    nasa_id: string;
    title: string;
    description: string;
    keywords?: string[];
    date_created: string;
    center: string;
    media_type: string;
  }>;
  links?: Array<{
    rel: string;
    href: string;
    render?: string;
  }>;
}

export interface ImageSearchResponse {
  collection: {
    items: NasaImageItem[];
    total: number;
  };
}

export interface Planet {
  id: string;
  name: string;
  emoji: string;
  diameter: string;
  distance: string;
  temperature: string;
  description: string;
  features: string[];
  color: string;
}
export interface Favorite {
  media_type: 'image' | 'video';
  url: string;
  title: string;
  date: string;
  copyright?: string;
  explanation: string;
}
