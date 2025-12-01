export interface APODResponse {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  title: string;
  url: string;
  copyright?: string;
}

export interface NasaImageItem {
  data: Array<{
    nasa_id: string;
    title: string;
    description: string;
    keywords?: string[];
    date_created: string;
    center: string;
  }>;
  links?: Array<{ href: string }>;
}

export interface Planet {
  name: string;
  diameter: string;
  distance: string;
  temperature: string;
  description: string;
  features: string[];
}
