const API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || 'hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI';
const BASE_URL = 'https://api.nasa.gov';
const IMAGES_URL = 'https://images-api.nasa.gov';

export const getAPODService = async (date?: string) => {
  try {
    const params = new URLSearchParams({ api_key: API_KEY, ...(date && { date }) });
    const res = await fetch(`${BASE_URL}/planetary/apod?${params}`);
    if (!res.ok) throw new Error('Failed to fetch APOD');
    return res.json();
  } catch (error) {
    console.error('APOD Error:', error);
    throw error;
  }
};

export const searchImagesService = async (query: string, page = 1) => {
  try {
    const params = new URLSearchParams({ q: query, media_type: 'image', page: page.toString() });
    const res = await fetch(`${IMAGES_URL}/search?${params}`);
    if (!res.ok) throw new Error('Failed to search images');
    return res.json();
  } catch (error) {
    console.error('Search Error:', error);
    throw error;
  }
};
