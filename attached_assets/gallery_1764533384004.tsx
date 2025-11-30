import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, X, Calendar, Tag, Info, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SpaceCard3D } from "@/components/ui/space-card-3d";
import { searchNasaImages, NasaImageItem } from "@/lib/nasa";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useFavorites } from "@/lib/favorites-store";
import { toast } from "sonner";

export default function Gallery() {
  const [searchQuery, setSearchQuery] = useState("nebula");
  const [inputValue, setInputValue] = useState("nebula");
  const [selectedImage, setSelectedImage] = useState<NasaImageItem | null>(null);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const { data: images, isLoading } = useQuery({
    queryKey: ["nasa-images", searchQuery],
    queryFn: () => searchNasaImages(searchQuery),
    enabled: !!searchQuery,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchQuery(inputValue);
    }
  };

  const toggleFavorite = (e: React.MouseEvent, item: NasaImageItem) => {
    e.stopPropagation();
    const id = item.data[0].nasa_id;
    const imageLink = item.links?.[0]?.href;
    const title = item.data?.[0]?.title;

    if (isFavorite(id)) {
      removeFavorite(id);
      toast.success("Eliminado de favoritos");
    } else {
      addFavorite({
        id,
        title,
        url: imageLink,
        date: item.data[0].date_created,
        type: 'gallery',
        description: item.data[0].description
      });
      toast.success("Añadido a favoritos");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-display font-bold text-white tracking-wide"
          >
            ARCHIVOS DE <span className="text-secondary">ESPACIO PROFUNDO</span>
          </motion.h1>
          <p className="text-muted-foreground">Buscar en la Librería de Imágenes y Video de la NASA</p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Buscar cosmos (ej. Galaxia)..." 
              className="pl-9 bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-secondary/50"
            />
          </div>
          <Button type="submit" variant="secondary" className="font-bold">
            BUSCAR
          </Button>
        </form>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-[300px] rounded-xl overflow-hidden">
              <Skeleton className="w-full h-full bg-white/5" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images?.map((item, index) => {
            const imageLink = item.links?.[0]?.href;
            const title = item.data?.[0]?.title;
            const description = item.data?.[0]?.description;
            const date = new Date(item.data?.[0]?.date_created).toLocaleDateString();
            const keywords = item.data?.[0]?.keywords?.slice(0, 3);
            
            if (!imageLink) return null;

            return (
              <Dialog key={item.data[0].nasa_id + index}>
                <DialogTrigger asChild>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group relative cursor-pointer"
                    onClick={() => setSelectedImage(item)}
                    whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                  >
                    <SpaceCard3D intensity={25} className="h-[300px]">
                      <Card className="relative h-full glass-card border-white/20 overflow-hidden rounded-xl group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-500">
                        <img 
                          src={imageLink} 
                          alt={title}
                          className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
                          loading="lazy"
                        />
                        <div className="absolute top-2 right-2 z-50 translate-z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="hover:bg-black/50 rounded-full backdrop-blur-sm"
                            onClick={(e) => toggleFavorite(e, item)}
                          >
                            <Heart 
                              className={`w-6 h-6 transition-colors ${isFavorite(item.data[0].nasa_id) ? "fill-red-500 text-red-500" : "text-white"}`} 
                            />
                          </Button>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 left-0 p-6 translate-z-20 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <h3 className="text-lg font-bold text-white font-display truncate" title={title}>{title}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2 mt-1" title={description}>{description}</p>
                        </div>
                      </Card>
                    </SpaceCard3D>
                  </motion.div>
                </DialogTrigger>
                
                <DialogContent className="max-w-4xl bg-black/90 border-white/10 backdrop-blur-xl text-white p-0 overflow-hidden gap-0">
                  <div className="grid md:grid-cols-2 h-[80vh] md:h-[600px]">
                    <div className="relative h-[300px] md:h-full bg-black/50">
                      <img 
                        src={imageLink} 
                        alt={title} 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-6 flex flex-col h-full overflow-hidden">
                      <DialogHeader className="mb-4">
                        <DialogTitle className="text-2xl font-display font-bold text-primary text-left">{title}</DialogTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                          <Calendar className="w-4 h-4" />
                          <span>{date}</span>
                        </div>
                      </DialogHeader>
                      
                      <ScrollArea className="flex-1 pr-4">
                        <DialogDescription className="text-gray-300 leading-relaxed text-justify">
                          {description || "No hay descripción disponible para este recurso de la misión."}
                        </DialogDescription>
                        
                        <div className="mt-6 space-y-4">
                          <div className="flex items-center gap-2 text-sm font-bold text-secondary uppercase tracking-wider">
                            <Tag className="w-4 h-4" /> Palabras Clave
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {item.data[0].keywords?.map((keyword, i) => (
                              <Badge key={i} variant="outline" className="border-white/20 bg-white/5 hover:bg-white/10">
                                {keyword}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 text-sm font-bold text-primary uppercase tracking-wider mt-6">
                            <Info className="w-4 h-4" /> Metadatos
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm">
                            <div className="text-muted-foreground">ID NASA:</div>
                            <div>{item.data[0].nasa_id}</div>
                            <div className="text-muted-foreground">Centro:</div>
                            <div>{item.data[0].center}</div>
                            {item.data[0].secondary_creator && (
                              <>
                                <div className="text-muted-foreground">Creador:</div>
                                <div>{item.data[0].secondary_creator}</div>
                              </>
                            )}
                          </div>
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
          
          {images?.length === 0 && (
            <div className="col-span-full text-center py-20 text-muted-foreground">
              No se encontraron fenómenos cósmicos en estas coordenadas. Intenta una búsqueda diferente.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
