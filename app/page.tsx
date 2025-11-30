"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-store";
import { useFavorites } from "@/lib/favorites-store";
import { getAPOD } from "@/lib/nasa";
import { Heart, Search, Loader } from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { SpaceBackground } from "@/components/ui/space-background";

export default function Home() {
  const [apods, setApods] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchType, setSearchType] = useState<"today" | "random" | "range">("today");
  const { user, login } = useAuth();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchToday();
  }, []);

  const fetchToday = async () => {
    try {
      setLoading(true);
      const data = await getAPOD();
      setApods([data]);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = (apod: any) => {
    if (isFavorite(apod.date)) {
      removeFavorite(apod.date);
    } else {
      addFavorite({
        id: apod.date,
        title: apod.title,
        url: apod.url,
        date: apod.date,
        type: 'apod',
        description: apod.explanation,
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
            <Link
              href="/auth/login"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
            >
              Login
            </Link>
            <Link
              href="/auth/register"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            TABLERO DE <span className="text-blue-400">MISIÓN</span>
          </h1>
          <p className="text-slate-400">Datos de Reconocimiento Diario</p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-300">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4" />
            <p>Loading cosmic wonders...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {apods.map((apod) => (
              <div
                key={apod.date}
                className="bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition group flex flex-col backdrop-blur"
              >
                <div className="relative overflow-hidden h-48 bg-slate-900">
                  {apod.media_type === "image" ? (
                    <img
                      src={apod.url}
                      alt={apod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-700">
                      <span className="text-slate-400">Video Content</span>
                    </div>
                  )}
                  <button
                    onClick={() => handleFavorite(apod)}
                    className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/70 rounded-full transition backdrop-blur"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFavorite(apod.date)
                          ? "text-red-500"
                          : "text-white"
                      }`}
                      fill={isFavorite(apod.date) ? "currentColor" : "none"}
                    />
                  </button>
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col">
                  <div>
                    <h3 className="font-semibold text-white line-clamp-2">
                      {apod.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">{apod.date}</p>
                  </div>

                  {apod.copyright && (
                    <p className="text-xs text-slate-500">© {apod.copyright}</p>
                  )}

                  <p className="text-sm text-slate-300 line-clamp-3 flex-1">
                    {apod.explanation}
                  </p>

                  {apod.hdurl && (
                    <a
                      href={apod.hdurl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition text-center"
                    >
                      View HD
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
