"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useFavorites } from "@/lib/favorites-store";
import { AppLayout } from "@/components/layout/app-layout";
import { User, Mail, Star, LogOut } from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { favorites } = useFavorites();

  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
    }
  }, [user, router]);

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  if (!user) {
    return null;
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            PERFIL DE <span className="text-blue-400">COMANDANTE</span>
          </h1>
          <p className="text-slate-400">Expediente Personal y Logros</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur space-y-6">
              <div className="flex items-center justify-center p-4 rounded-full bg-blue-600/20 border border-blue-600/50 w-32 h-32 mx-auto">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-blue-400 to-cyan-400 flex items-center justify-center font-bold text-xl text-slate-900">
                  {user.username.substring(0, 2).toUpperCase()}
                </div>
              </div>
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-white">{user.username}</h2>
                <p className="text-blue-400 text-sm font-semibold mt-1">
                  {user.role === "admin" ? "ALMIRANTE DE FLOTA" : "CADETE ESPACIAL"}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-700">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-blue-400" />
                  <div>
                    <p className="text-xs text-slate-400">Usuario</p>
                    <p className="text-sm text-white">{user.username}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm text-white break-all">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-yellow-400" />
                  <div>
                    <p className="text-xs text-slate-400">Favoritos</p>
                    <p className="text-sm text-white">{favorites.length} guardados</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full mt-6 px-4 py-3 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Abortar Misión
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                Descubrimientos Archivados ({favorites.length})
              </h3>

              {favorites.length === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-slate-700 rounded-lg">
                  <p className="text-slate-400 text-sm">No hay descubrimientos guardados recientemente.</p>
                  <p className="text-xs text-slate-500 mt-2">Explora la galería para añadir elementos a tus favoritos.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favorites.map((fav) => (
                    <div key={fav.id} className="group relative aspect-video rounded-lg overflow-hidden border border-slate-700 bg-slate-900">
                      <img src={fav.url} alt={fav.title} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent flex flex-col justify-end p-3">
                        <p className="text-xs text-blue-400 uppercase font-semibold mb-1">{fav.type}</p>
                        <h4 className="text-sm font-bold text-white line-clamp-1">{fav.title}</h4>
                        <p className="text-xs text-slate-400">{new Date(fav.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
