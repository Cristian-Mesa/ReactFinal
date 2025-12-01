import { useState } from 'react';
import { searchImagesService } from '@/services/nasa.service';

/**
 * Hook para búsqueda de imágenes en la galería
 */
export const useGallerySearch = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchImages = async (query: string, page = 1) => {
    try {
      setLoading(true);
      setError(null);
      const result = await searchImagesService(query, page);
      setImages(result.collection.items);
      return result;
    } catch (err: any) {
      setError(err.message || 'Error searching images');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { images, loading, error, searchImages };
};
