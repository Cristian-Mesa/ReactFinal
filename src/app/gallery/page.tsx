"use client";

import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useFavorites } from "@/lib/favorites-store";
import { searchNasaImages, type NasaImageItem } from "@/lib/nasa";
import { Heart, Search, Loader, X } from "lucide-react";

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("nebula");
  const [inputValue, setInputValue] = useState("nebula");
  const [images, setImages] = useState<NasaImageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<NasaImageItem | null>(null);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    fetchImages(searchQuery);
  }, []);

  const fetchImages = async (query: string) => {
    try {
      setLoading(true);
      setImages(await searchNasaImages(query));
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchQuery(inputValue);
      fetchImages(inputValue);
    }
  };

  const toggleFav = (e: React.MouseEvent, item: NasaImageItem) => {
    e.stopPropagation();
    const id = item.data[0].nasa_id;
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite({
        id,
        title: item.data[0].title,
        url: item.links?.[0]?.href || "",
        date: item.data[0].date_created,
        type: "gallery",
        description: item.data[0].description,
      });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h1 className="text-4xl font-bold text-white">ARCHIVOS DE <span className="text-blue-400">ESPACIO PROFUNDO</span></h1>
          
          <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Buscar..."
                className="pl-9 w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
              />
            </div>
            <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
              BUSCAR
            </button>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-300">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4" />
            <p>Escaneando...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item, i) => {
              const url = item.links?.[0]?.href;
              if (!url) return null;
              return (
                <div key={item.data[0].nasa_id + i} className="group relative cursor-pointer" onClick={() => setSelected(item)}>
                  <div className="relative h-64 rounded-xl overflow-hidden bg-slate-900 border border-slate-700 group-hover:border-blue-600/50 transition">
                    <img src={url} alt={item.data[0].title} className="w-full h-full object-cover group-hover:scale-110 transition duration-300" loading="lazy" />
                    <div className="absolute top-2 right-2 z-50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => toggleFav(e, item)} className="p-2 bg-black/50 hover:bg-black/70 rounded-full transition">
                        <Heart className={`w-5 h-5 ${isFavorite(item.data[0].nasa_id) ? "text-red-500" : "text-white"}`} fill={isFavorite(item.data[0].nasa_id) ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform w-full">
                      <h3 className="text-sm font-bold text-white line-clamp-1">{item.data[0].title}</h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selected && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <div className="bg-slate-800 border border-slate-700 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 flex items-center justify-between p-4 border-b border-slate-700 bg-slate-800">
                <h2 className="text-xl font-bold text-white flex-1 line-clamp-2">{selected.data[0].title}</h2>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-slate-700 rounded-lg">
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="grid md:grid-cols-2">
                <div className="relative bg-black/50 flex items-center justify-center min-h-96">
                  <img src={selected.links?.[0]?.href} alt={selected.data[0].title} className="max-w-full max-h-full object-contain" />
                </div>

                <div className="p-6 space-y-4 overflow-y-auto">
                  <div>
                    <h3 className="text-sm text-slate-400 font-semibold mb-2">DESCRIPCIÓN</h3>
                    <p className="text-sm text-slate-200">{selected.data[0].description}</p>
                  </div>

                  {selected.data[0].keywords?.length > 0 && (
                    <div>
                      <h3 className="text-sm text-slate-400 font-semibold mb-2">PALABRAS CLAVE</h3>
                      <div className="flex flex-wrap gap-2">
                        {selected.data[0].keywords.slice(0, 5).map((k, i) => (
                          <span key={i} className="px-3 py-1 bg-blue-600/20 border border-blue-600/50 text-blue-300 text-xs rounded-full">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-700 space-y-2">
                    <div>
                      <p className="text-xs text-slate-500">Centro</p>
                      <p className="text-sm text-white">{selected.data[0].center}</p>
                    </div>
                    {selected.data[0].date_created && (
                      <div>
                        <p className="text-xs text-slate-500">Fecha</p>
                        <p className="text-sm text-white">{new Date(selected.data[0].date_created).toLocaleDateString()}</p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => toggleFav({ stopPropagation: () => {} } as any, selected)}
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite(selected.data[0].nasa_id) ? "text-red-500" : ""}`} fill={isFavorite(selected.data[0].nasa_id) ? "currentColor" : "none"} />
                    {isFavorite(selected.data[0].nasa_id) ? "Quitar" : "Agregar"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
