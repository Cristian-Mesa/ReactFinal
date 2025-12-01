"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useFavorites } from "@/stores/favorites-store";
import { getAPODService } from "@/services/nasa.service";
import { Heart, Loader, Zap, Users, Satellite, Rocket, Calendar, Eye } from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { SpaceBackground } from "@/components/ui/space-background";

const SPACE_FACTS = [
  "La luz del Sol tarda 8 minutos en llegar a la Tierra",
  "Un año en Neptuno equivale a 165 años terrestres",
  "Hay más estrellas que granos de arena en todas las playas de la Tierra",
  "La Vía Láctea contiene entre 100 a 200 mil millones de estrellas",
  "Un agujero negro puede distorsionar el tiempo y el espacio",
  "Venus gira hacia atrás en comparación con otros planetas",
  "Titán, la luna de Saturno, tiene océanos bajo su superficie",
];

const MISSIONS = [
  { name: "JWST", status: "Activa" },
  { name: "Curiosity Rover", status: "Activa" },
  { name: "ISS", status: "Activa" },
  { name: "Parker Solar Probe", status: "Activa" },
];

const STATS = [
  { icon: Rocket, label: "Misiones Activas", value: "4", color: "text-blue-400" },
  { icon: Users, label: "Astronautas en ISS", value: "7", color: "text-cyan-400" },
  { icon: Eye, label: "Mis Favoritos", value: null, color: "text-red-400" },
  { icon: Satellite, label: "Satélites Activos", value: "8,600+", color: "text-purple-400" },
];

export default function Home() {
  const [apod, setApod] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [randomFact, setRandomFact] = useState(SPACE_FACTS[0]);
  const { user } = useAuthStore();
  const { addFavorite, removeFavorite, isFavorite, favorites } = useFavorites();

  useEffect(() => {
    fetchToday();
    const interval = setInterval(() => {
      setRandomFact(SPACE_FACTS[Math.floor(Math.random() * SPACE_FACTS.length)]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchToday = async () => {
    try {
      setLoading(true);
      const data = await getAPODService();
      setApod(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (item: any) => {
    if (isFavorite(item.date)) {
      removeFavorite(item.date);
    } else {
      addFavorite({
        id: item.date,
        title: item.title,
        url: item.url,
        date: item.date,
        type: 'apod',
        description: item.explanation,
      });
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SpaceBackground />
        <div className="relative z-10 text-center space-y-6 max-w-md">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Space Explorer
          </h1>
          <p className="text-lg text-slate-300">
            Discover the Universe with NASA's Astronomy Picture of the Day
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/login" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
              Login
            </Link>
            <Link href="/register" className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition">
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-white">TABLERO DE <span className="text-blue-400">MISIÓN</span></h1>
          <p className="text-slate-400">Datos de Reconocimiento Diario</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-slate-700/50 ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">
                    {stat.label === "Mis Favoritos" ? favorites.length : stat.value}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-300">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4" />
            <p>Escaneando el cosmos...</p>
          </div>
        ) : apod ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 backdrop-blur flex flex-col h-full">
                <div className="relative overflow-hidden h-96 bg-slate-900 group">
                  {apod.media_type === "image" ? (
                    <img src={apod.url} alt={apod.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-700">
                      <span className="text-slate-400">Video Content</span>
                    </div>
                  )}
                  <button
                    onClick={() => toggleFavorite(apod)}
                    className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 rounded-full transition backdrop-blur"
                  >
                    <Heart
                      className={`w-5 h-5 ${isFavorite(apod.date) ? "text-red-500" : "text-white"}`}
                      fill={isFavorite(apod.date) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col">
                  <div>
                    <h2 className="text-2xl font-bold text-white line-clamp-2">{apod.title}</h2>
                    <p className="text-sm text-blue-400 mt-2 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {apod.date}
                    </p>
                  </div>
                  {apod.copyright && <p className="text-xs text-slate-500">© {apod.copyright}</p>}
                  <p className="text-sm text-slate-300 leading-relaxed flex-1">{apod.explanation}</p>
                  {apod.hdurl && (
                    <a href={apod.hdurl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition text-center">
                      Ver HD
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-blue-600/20 to-cyan-600/20 border border-blue-600/50 rounded-lg p-4 backdrop-blur">
                <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-400" />
                  ¿Sabías que?
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">{randomFact}</p>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-blue-400" />
                  Misiones Activas
                </h3>
                <div className="space-y-3">
                  {MISSIONS.map((m) => (
                    <div key={m.name} className="flex items-center justify-between">
                      <span className="text-sm text-white">{m.name}</span>
                      <span className="text-xs px-2 py-1 bg-green-600/20 text-green-400 border border-green-600/50 rounded">
                        {m.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-blue-400" />
                  Sobre esta Imagen
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-slate-400">Tipo</p>
                    <p className="text-white">{apod.media_type === "image" ? "Imagen" : "Video"}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Caracteres</p>
                    <p className="text-white">{apod.explanation.length.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Favorito</p>
                    <p className={isFavorite(apod.date) ? "text-red-400" : "text-slate-300"}>
                      {isFavorite(apod.date) ? "Guardado" : "Sin guardar"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 border border-slate-700 rounded-lg p-6 backdrop-blur">
          <h3 className="text-white font-semibold mb-4">Exploración Rápida</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Link href="/gallery" className="px-4 py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-600/50 rounded-lg transition text-center text-sm font-semibold">
              Galería
            </Link>
            <Link href="/solar-system" className="px-4 py-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-600/50 rounded-lg transition text-center text-sm font-semibold">
              Sistema Solar
            </Link>
            <Link href="/profile" className="px-4 py-3 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 border border-cyan-600/50 rounded-lg transition text-center text-sm font-semibold">
              Perfil
            </Link>
            <Link href="/favorites" className="px-4 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-600/50 rounded-lg transition text-center text-sm font-semibold">
              Favoritos
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
