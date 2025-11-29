'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Favorite {
  id: string;
  date: string;
  title: string;
  explanation: string;
  url: string;
}

export default function Favorites() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    fetchFavorites();
  }, []);

  const checkAuth = async () => {
    const res = await fetch('/api/auth/me');
    if (!res.ok) router.push('/login');
  };

  const fetchFavorites = async () => {
    try {
      const res = await fetch('/api/favorites');
      if (!res.ok) throw new Error('Error fetching favorites');
      const data = await res.json();
      setFavorites(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/favorites/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setFavorites(favorites.filter(f => f.id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <nav className="border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🚀 NASA Space</h1>
          <div className="space-x-4">
            <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            <Link href="/profile" className="hover:text-blue-400">Perfil</Link>
            <button onClick={() => window.location.href = '/api/auth/logout'} className="bg-red-600 px-4 py-2 rounded">Salir</button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-8">★ Mis Favoritos</h2>

        {loading ? (
          <div className="text-center py-12">Cargando...</div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12 text-gray-400">No tienes favoritos aún</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favorites.map(fav => (
              <div key={fav.id} className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition">
                <img src={fav.url} alt={fav.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold mb-2">{fav.title}</h3>
                  <p className="text-sm text-gray-400 mb-4">{fav.date}</p>
                  <button
                    onClick={() => handleDelete(fav.id)}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
