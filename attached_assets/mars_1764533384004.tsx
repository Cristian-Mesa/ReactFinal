import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { getMarsPhotos } from "@/lib/nasa";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Camera, Radio, Heart } from "lucide-react";
import { SpaceCard3D } from "@/components/ui/space-card-3d";
import { useFavorites } from "@/lib/favorites-store";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function MarsGallery() {
  const { data: photos, isLoading, error, isError } = useQuery({
    queryKey: ["mars-photos"],
    queryFn: async () => {
      try {
        return await getMarsPhotos(1000);
      } catch (err) {
        console.error("Mars API Error:", err);
        throw err;
      }
    },
    retry: 1,
  });
  
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const toggleFavorite = (photo: any) => {
    const id = String(photo.id);
    if (isFavorite(id)) {
      removeFavorite(id);
      toast.success("Eliminado de favoritos");
    } else {
      addFavorite({
        id,
        title: `Mars Rover - ${photo.camera.full_name}`,
        url: photo.img_src,
        date: photo.earth_date,
        type: 'mars',
        description: `Foto tomada por el rover ${photo.rover.name} (Sol ${photo.sol})`
      });
      toast.success("Añadido a favoritos");
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-xl bg-white/5" />
        ))}
      </div>
    );
  }

  if (isError || !photos) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-4">
        <p className="text-red-400 text-lg font-bold">⚠️ Error al cargar fotos de Marte</p>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          {error?.message || "No pudimos conectar con la API de NASA. Verifica tu conexión e intenta nuevamente."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-white tracking-wide"
        >
          ROVERS DE <span className="text-destructive">MARTE</span>
        </motion.h1>
        <p className="text-muted-foreground">Imágenes de Superficie del Rover Curiosity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {photos?.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <SpaceCard3D intensity={15} className="h-full">
              <Card className="glass-card border-white/10 overflow-hidden group hover:border-primary/50 transition-colors h-full">
                <div className="relative aspect-square overflow-hidden bg-black">
                  <img 
                    src={photo.img_src} 
                    alt={`Mars Rover Photo ${photo.id}`}
                    className="object-cover w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
                    loading="lazy"
                  />
                  <div className="absolute top-2 right-2 translate-z-10 flex gap-2 items-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="hover:bg-black/50 rounded-full h-8 w-8"
                      onClick={() => toggleFavorite(photo)}
                    >
                      <Heart 
                        className={`w-5 h-5 transition-colors ${isFavorite(String(photo.id)) ? "fill-red-500 text-red-500" : "text-white"}`} 
                      />
                    </Button>
                    <Badge className="bg-black/60 backdrop-blur text-white border-white/20">
                      Sol {photo.sol}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 space-y-3 translate-z-10">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Camera className="w-3 h-3" /> {photo.camera.name}
                    </span>
                    <span>{photo.earth_date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-destructive animate-pulse" />
                    <span className="text-sm font-bold text-white font-display tracking-wider">
                      {photo.rover.name.toUpperCase()}
                    </span>
                  </div>
                </div>
              </Card>
            </SpaceCard3D>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
