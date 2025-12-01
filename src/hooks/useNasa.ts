import { useState } from 'react';
import { getAPOD, searchNasaImages } from '@/lib/nasa';

/**
 * Custom Hook para llamadas a la API de NASA
 * Maneja loading, errores y data
 */
export const useNasa = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState(null);

  const fetchAPOD = async (date?: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAPOD(date);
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
      const result = await searchNasaImages(query);
      setData(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Error searching images');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    data,
    fetchAPOD,
    searchImages,
  };
};
