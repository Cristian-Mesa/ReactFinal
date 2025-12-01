const NASA_API_KEY = 'hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI';
const NASA_BASE = 'https://api.nasa.gov';

export interface NasaImageItem {
  data: Array<{
    nasa_id: string;
    title: string;
    description: string;
    date_created: string;
    center: string;
    keywords?: string[];
  }>;
  links?: Array<{ href: string }>;
}

export async function getAPOD() {
  const res = await fetch(`${NASA_BASE}/planetary/apod?api_key=${NASA_API_KEY}`);
  if (!res.ok) throw new Error('Failed to fetch APOD');
  return res.json();
}

export async function searchNasaImages(query: string): Promise<NasaImageItem[]> {
  const res = await fetch(`${NASA_BASE}/search?q=${encodeURIComponent(query)}&api_key=${NASA_API_KEY}`);
  if (!res.ok) throw new Error('Failed to search images');
  const data = await res.json();
  return data.collection?.items || [];
}
