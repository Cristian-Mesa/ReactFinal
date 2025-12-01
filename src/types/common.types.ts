export interface Favorite {
  id: string;
  title: string;
  url: string;
  date: string;
  type: 'apod' | 'gallery';
  description?: string;
  media_type?: 'image' | 'video';
  copyright?: string;
  explanation?: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}
