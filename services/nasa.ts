import axios from "axios";
import type { NasaApod } from "@/types/nasa";

const API_KEY = "hSaI1Z4eK7DjVsNeUnnmbakDDL1049Vk4fFShSTI";
const BASE_URL = "https://api.nasa.gov/planetary/apod";

export const nasaService = {
  async getApod(date?: string): Promise<NasaApod> {
    try {
      const params: any = { api_key: API_KEY };
      if (date) params.date = date;
      
      const response = await axios.get(BASE_URL, { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching APOD:", error);
      throw error;
    }
  },

  async getApodRange(startDate: string, endDate: string): Promise<NasaApod[]> {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          api_key: API_KEY,
          start_date: startDate,
          end_date: endDate,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching APOD range:", error);
      throw error;
    }
  },

  async getRandomApod(count: number = 1): Promise<NasaApod[]> {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          api_key: API_KEY,
          count,
        },
      });
      return Array.isArray(response.data) ? response.data : [response.data];
    } catch (error) {
      console.error("Error fetching random APOD:", error);
      throw error;
    }
  },
};
