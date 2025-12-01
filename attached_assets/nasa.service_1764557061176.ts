

const NASA_API_BASE = 'https://api.nasa.gov';
const NASA_API_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || 'hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI';


export const getAPODService = async (date?: string) => {
  try {
    const params = new URLSearchParams({
      api_key: NASA_API_KEY,
      ...(date && { date }),
    });

    const response = await fetch(
      `${NASA_API_BASE}/planetary/apod?${params}`
    );

    if (!response.ok) throw new Error('Failed to fetch APOD');
    return await response.json();
  } catch (error) {
    console.error('APOD Service Error:', error);
    throw error;
  }
};


export const searchImagesService = async (query: string, page = 1) => {
  try {
    const params = new URLSearchParams({
      q: query,
      media_type: 'image',
      page: page.toString(),
    });

    const response = await fetch(
      `https://images-api.nasa.gov/search?${params}`
    );

    if (!response.ok) throw new Error('Failed to search images');
    return await response.json();
  } catch (error) {
    console.error('Search Images Service Error:', error);
    throw error;
  }
};


export const getPlanetInfoService = async (planetName: string) => {
  try {
    return {
      name: planetName,
      data: {},
    };
  } catch (error) {
    console.error('Planet Info Service Error:', error);
    throw error;
  }
};
