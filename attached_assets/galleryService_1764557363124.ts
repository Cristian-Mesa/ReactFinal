import { searchImagesService } from '@/services/nasa.service';

/**
 * Servicio específico de galería
 * Encapsula lógica relacionada con la galería
 */

export const galleryService = {
  searchImages: async (query: string, page = 1) => {
    return await searchImagesService(query, page);
  },

  // Aquí pueden ir otros métodos específicos de galería
  filterByKeyword: (images: any[], keyword: string) => {
    return images.filter((img) =>
      img.data[0].keywords?.some((k: string) =>
        k.toLowerCase().includes(keyword.toLowerCase())
      )
    );
  },
};
