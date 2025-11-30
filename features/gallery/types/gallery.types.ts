import { NasaImageItem } from '@/types/nasa.types';

export interface GalleryFilters {
  query: string;
  page: number;
  limit: number;
}

export interface GalleryState {
  images: NasaImageItem[];
  isLoading: boolean;
  error: string | null;
  totalResults: number;
}
