import { motion } from "framer-motion";
import { User, Mail, Shield, Star, Clock, Trophy, Heart, Trash2, ExternalLink } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SpaceCard3D } from "@/components/ui/space-card-3d";
import { useFavorites } from "@/lib/favorites-store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Profile() {
  const { user } = useAuth();
  const { favorites, removeFavorite } = useFavorites();

  if (!user) return null;

  return (
    <div className="space-y-8">
       {/* Header */}
       <div className="flex flex-col gap-2">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-white tracking-wide"
        >
          PERFIL DE <span className="text-primary">COMANDANTE</span>
        </motion.h1>
        <p className="text-muted-foreground">Expediente Personal y Logros</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-1"
        >
          <SpaceCard3D intensity={10}>
            <Card className="glass-card border-white/10 h-full min-h-[400px]">
              <CardContent className="pt-8 flex flex-col items-center text-center space-y-6">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-secondary p-1 shadow-[0_0_30px_rgba(6,182,212,0.5)]">
                  <Avatar className="w-full h-full border-4 border-black">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-black text-3xl font-bold text-white font-display">
                      {user.username.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white font-display tracking-wide">{user.username}</h2>
                  <Badge variant="outline" className="mt-2 border-primary text-primary bg-primary/10 px-4 py-1">
                    {user.role === 'admin' ? 'ALMIRANTE DE FLOTA' : 'CADETE ESPACIAL'}
                  </Badge>
                </div>

                <div className="w-full space-y-4 pt-6 text-left border-t border-white/10">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-white transition-colors">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-white transition-colors">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="capitalize">Acceso Nivel: {user.role}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-white transition-colors">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>Unido: {new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SpaceCard3D>
        </motion.div>

        {/* Stats & Favorites */}
        <div className="md:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="bg-primary/5 border-primary/20 hover:bg-primary/10 transition-colors">
                      <CardContent className="p-6 flex items-center gap-4">
                          <div className="p-4 rounded-full bg-primary/20 text-primary box-glow">
                              <Trophy className="w-8 h-8" />
                          </div>
                          <div>
                              <p className="text-sm text-muted-foreground uppercase tracking-wider">Misiones Cumplidas</p>
                              <p className="text-3xl font-bold text-white font-display">12</p>
                          </div>
                      </CardContent>
                  </Card>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="bg-secondary/5 border-secondary/20 hover:bg-secondary/10 transition-colors">
                      <CardContent className="p-6 flex items-center gap-4">
                          <div className="p-4 rounded-full bg-secondary/20 text-secondary box-glow">
                              <Star className="w-8 h-8" />
                          </div>
                          <div>
                              <p className="text-sm text-muted-foreground uppercase tracking-wider">Puntos de Exploración</p>
                              <p className="text-3xl font-bold text-white font-display">4,520</p>
                          </div>
                      </CardContent>
                  </Card>
                </motion.div>
            </div>

            {/* Recent Activity / Favorites Mock */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="glass-card border-white/10 min-h-[400px] flex flex-col">
                  <CardHeader>
                      <div className="flex items-center gap-2">
                        <Heart className="text-red-500 w-5 h-5" />
                        <CardTitle className="text-white font-display text-xl">Descubrimientos Archivados ({favorites.length})</CardTitle>
                      </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                      {favorites.length === 0 ? (
                        <div className="text-center py-10 border-2 border-dashed border-white/10 rounded-lg h-full flex flex-col items-center justify-center">
                          <p className="text-muted-foreground text-sm">No hay descubrimientos guardados recientemente en tu bitácora.</p>
                          <p className="text-xs text-white/20 mt-2">Explora la galería para añadir elementos.</p>
                        </div>
                      ) : (
                        <ScrollArea className="h-[400px] pr-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {favorites.map((fav) => (
                              <motion.div 
                                key={fav.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-black/50"
                              >
                                <img src={fav.url} alt={fav.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-3">
                                  <div className="flex justify-between items-end">
                                    <div>
                                      <Badge variant="outline" className="text-[10px] px-1 py-0 mb-1 border-white/20 text-white/70 uppercase">{fav.type}</Badge>
                                      <h4 className="text-sm font-bold text-white line-clamp-1">{fav.title}</h4>
                                      <p className="text-xs text-muted-foreground">{new Date(fav.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="flex gap-1">
                                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:bg-destructive/20 hover:text-destructive" onClick={() => removeFavorite(fav.id)}>
                                        <Trash2 className="w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </ScrollArea>
                      )}
                  </CardContent>
              </Card>
            </motion.div>
        </div>
      </div>
    </div>
  );
}
