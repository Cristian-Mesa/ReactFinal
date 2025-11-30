import { useState, useEffect } from "react";

const API_KEY = "hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI";
const BASE_URL = "https://api.nasa.gov";
const IMAGES_API_URL = "https://images-api.nasa.gov";

export interface ApodData {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: string;
  service_version: string;
  title: string;
  url: string;
  copyright?: string;
}

export interface RoverPhoto {
  id: number;
  sol: number;
  camera: {
    id: number;
    name: string;
    rover_id: number;
    full_name: string;
  };
  img_src: string;
  earth_date: string;
  rover: {
    id: number;
    name: string;
    landing_date: string;
    launch_date: string;
    status: string;
  };
}

export interface NasaImageItem {
  href: string;
  data: {
    center: string;
    title: string;
    nasa_id: string;
    date_created: string;
    keywords: string[];
    media_type: string;
    description_508: string;
    secondary_creator: string;
    description: string;
  }[];
  links: {
    href: string;
    rel: string;
    render: string;
  }[];
}

export interface NasaImageCollection {
  collection: {
    version: string;
    href: string;
    items: NasaImageItem[];
    metadata: {
      total_hits: number;
    };
  };
}

export async function getAPOD(): Promise<ApodData> {
  const response = await fetch(`${BASE_URL}/planetary/apod?api_key=${API_KEY}`);
  if (!response.ok) throw new Error("Failed to fetch APOD");
  return response.json();
}

export async function getMarsPhotos(sol: number = 1000): Promise<RoverPhoto[]> {
  // Try different sols if one fails
  for (let attemptSol of [1000, 3000, 1500]) {
    try {
      const response = await fetch(
        `${BASE_URL}/mars-photos/api/v1/rovers/curiosity/photos?sol=${attemptSol}&api_key=${API_KEY}`
      );
      if (!response.ok) {
        console.error(`Mars API returned ${response.status}`);
        continue;
      }
      const data = await response.json();
      if (data.photos && data.photos.length > 0) {
        return data.photos.slice(0, 50);
      }
    } catch (err) {
      console.error(`Failed to fetch sol ${attemptSol}:`, err);
      continue;
    }
  }
  throw new Error("No pudimos cargar fotos de Marte. Intenta más tarde.");
}

export async function searchNasaImages(query: string): Promise<NasaImageItem[]> {
  const response = await fetch(`${IMAGES_API_URL}/search?q=${query}&media_type=image`);
  if (!response.ok) throw new Error("Failed to fetch NASA images");
  const data: NasaImageCollection = await response.json();
  return data.collection.items.slice(0, 50); // Return top 50 results
}
