import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Zap, Users, Rocket, Heart, ExternalLink, Info } from "lucide-react";
import { getAPOD } from "@/lib/nasa";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { SpaceCard3D } from "@/components/ui/space-card-3d";
import { useFavorites } from "@/lib/favorites-store";
import { toast } from "sonner";

const SPACE_FACTS = [
  { icon: "🌌", title: "Vía Láctea", desc: "Contiene ~100-200 mil millones de estrellas" },
  { icon: "⭐", title: "Sol", desc: "Quema 600M toneladas de hidrógeno/segundo" },
  { icon: "🪐", title: "Júpiter", desc: "Puede caber 1,321 Tierras en su volumen" },
  { icon: "🌍", title: "Tierra", desc: "Orbita al Sol cada 365.25 días" },
  { icon: "💫", title: "Agujeros Negros", desc: "La luz no puede escapar de su gravedad" },
  { icon: "🚀", title: "Voyager 1", desc: "La sonda más lejana viajando 17 km/segundo" },
];

const MISSIONS = [
  { name: "Apolo 11", year: 1969, desc: "Primer humano en la Luna", status: "Completada" },
  { name: "Hubble", year: 1990, desc: "Observatorio espacial revolucionario", status: "Activo" },
  { name: "Mars 2020", year: 2021, desc: "Rover Perseverance en Marte", status: "Activo" },
  { name: "James Webb", year: 2021, desc: "Telescopio infrarrojo más potente", status: "Activo" },
];

export default function Dashboard() {
  const { data: apod, isLoading } = useQuery({
    queryKey: ["apod"],
    queryFn: getAPOD,
  });

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const toggleFavorite = () => {
    if (!apod) return;
    const id = apod.date;
    if (isFavorite(id)) {
      removeFavorite(id);
      toast.success("Eliminado de favoritos");
    } else {
      addFavorite({
        id,
        title: apod.title,
        url: apod.url,
        date: apod.date,
        type: 'apod',
        description: apod.explanation
      });
      toast.success("Añadido a favoritos");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-12 w-64 bg-white/10 rounded animate-pulse" />
        <div className="grid lg:grid-cols-2 gap-8">
          <Skeleton className="aspect-video w-full rounded-xl bg-white/5" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4 bg-white/5" />
            <Skeleton className="h-4 w-full bg-white/5" />
            <Skeleton className="h-4 w-full bg-white/5" />
          </div>
        </div>
      </div>
    );
  }

  if (!apod) return null;

  return (
    <div className="space-y-12">
      {/* Encabezado */}
      <div className="flex flex-col gap-2">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-white tracking-wide"
        >
          TABLERO DE <span className="text-primary">MISIÓN</span>
        </motion.h1>
        <p className="text-muted-foreground">Datos de Reconocimiento Diario</p>
      </div>

      {/* APOD Section */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10"
        >
          <SpaceCard3D intensity={30} className="w-full h-full">
            <Card className="glass-card border-white/10 overflow-hidden group h-full">
              <div className="relative aspect-video overflow-hidden">
                {apod.media_type === "image" ? (
                  <img 
                    src={apod.url} 
                    alt={apod.title}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <iframe
                    src={apod.url}
                    title={apod.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 transform-style-3d translate-z-10 justify-between">
                  <Button variant="secondary" size="sm" className="gap-2 translate-z-20" asChild>
                    <a href={apod.hdurl || apod.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" /> Alta Resolución
                    </a>
                  </Button>
                  
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    className="bg-black/50 hover:bg-black/70 rounded-full translate-z-20"
                    onClick={toggleFavorite}
                  >
                    <Heart className={`w-6 h-6 transition-colors ${isFavorite(apod.date) ? "fill-red-500 text-red-500" : "text-white"}`} />
                  </Button>
                </div>
              </div>
            </Card>
          </SpaceCard3D>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5 text-primary" />
              <p className="text-xs text-primary font-display font-bold tracking-wider">FOTOGRAFÍA DEL DÍA</p>
            </div>
            <h2 className="text-2xl font-display font-bold text-white">{apod.title}</h2>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" /> {apod.date}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-white/80">{apod.explanation}</p>

          {apod.copyright && (
            <p className="text-xs text-muted-foreground">© {apod.copyright}</p>
          )}
        </motion.div>
      </div>

      {/* Stats Section */}
      <div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl font-display font-bold text-white mb-6 tracking-wide"
        >
          EXPLORACIÓN <span className="text-secondary">CÓSMICA</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Rocket, label: "Misiones Activas", value: "4", color: "from-primary to-blue-500" },
            { icon: Users, label: "Astronautas ISS", value: "7", color: "from-secondary to-purple-500" },
            { icon: Zap, label: "Exoplanetas Descubiertos", value: "5.5K+", color: "from-amber-500 to-orange-500" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + idx * 0.1 }}
            >
              <SpaceCard3D intensity={15}>
                <Card className="glass-card border-white/10 p-6 bg-gradient-to-br from-white/5 to-white/0">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                      <p className="text-3xl font-display font-bold text-white">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color} text-white`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                  </div>
                </Card>
              </SpaceCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Facts Section */}
      <div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-2xl font-display font-bold text-white mb-6 tracking-wide"
        >
          DATOS <span className="text-primary">FASCINANTES</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SPACE_FACTS.map((fact, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + idx * 0.05 }}
            >
              <SpaceCard3D intensity={10}>
                <Card className="glass-card border-white/10 p-4 h-full hover:border-primary/50 transition-all group cursor-pointer">
                  <div className="space-y-3">
                    <div className="text-3xl">{fact.icon}</div>
                    <p className="font-display font-bold text-white group-hover:text-primary transition-colors">
                      {fact.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {fact.desc}
                    </p>
                  </div>
                </Card>
              </SpaceCard3D>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Missions Section */}
      <div>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="text-2xl font-display font-bold text-white mb-6 tracking-wide"
        >
          HITOS DE <span className="text-secondary">EXPLORACIÓN</span>
        </motion.h2>
        
        <div className="space-y-3">
          {MISSIONS.map((mission, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + idx * 0.1 }}
            >
              <SpaceCard3D intensity={8}>
                <Card className="glass-card border-white/10 p-4 hover:border-primary/50 transition-all group">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-display font-bold text-white group-hover:text-primary transition-colors">
                        {mission.name}
                      </p>
                      <p className="text-sm text-muted-foreground">{mission.desc}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge variant="outline" className="border-primary/50 text-primary bg-primary/10">
                        {mission.year}
                      </Badge>
                      <Badge variant="outline" className={`border-white/20 ${mission.status === "Activo" ? "bg-green-500/10 text-green-400" : "bg-white/10"}`}>
                        {mission.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </SpaceCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
