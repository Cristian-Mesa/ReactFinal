import { searchImagesService } from '@/services/nasa.service';

export const galleryService = {
  searchImages: async (query: string, page = 1) => {
    return await searchImagesService(query, page);
  },

  filterByKeyword: (images: any[], keyword: string) => {
    return images.filter((img) =>
      img.data?.[0]?.keywords?.some((k: string) =>
        k.toLowerCase().includes(keyword.toLowerCase())
      )
    );
  },
};
