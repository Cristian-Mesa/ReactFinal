import { useState } from 'react';
import { getAPODService, searchImagesService } from '@/services/nasa.service';

export const useNasa = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState(null);

  const fetchAPOD = async (date?: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAPODService(date);
      setData(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Error fetching APOD');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const searchImages = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await searchImagesService(query);
      setData(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Error searching images');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, data, fetchAPOD, searchImages };
};
