'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ApodImage {
  date: string;
  title: string;
  explanation: string;
  url: string;
  hdurl?: string;
  media_type: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [apod, setApod] = useState<ApodImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    checkAuth();
    fetchApod();
  }, [selectedDate]);

  const checkAuth = async () => {
    const res = await fetch('/api/auth/me');
    if (!res.ok) router.push('/login');
  };

  const fetchApod = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/nasa/apod?date=${selectedDate}`);
      if (!res.ok) throw new Error('Error fetching APOD');
      const data = await res.json();
      setApod(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFavorite = async () => {
    if (!apod) return;
    try {
      const res = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: apod.date,
          title: apod.title,
          explanation: apod.explanation,
          url: apod.url,
          hdurl: apod.hdurl || null,
          media_type: apod.media_type,
        }),
      });
      if (res.ok) setMessage('¡Agregado a favoritos!');
    } catch (error) {
      setMessage('Error al agregar favorito');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <nav className="border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🚀 NASA Space</h1>
          <div className="space-x-4">
            <Link href="/favorites" className="hover:text-blue-400">Favoritos</Link>
            <Link href="/profile" className="hover:text-blue-400">Perfil</Link>
            <button onClick={() => window.location.href = '/api/auth/logout'} className="bg-red-600 px-4 py-2 rounded">Salir</button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <h2 className="text-4xl font-bold mb-6">Imagen Astronómica del Día</h2>

        <div className="mb-6">
          <label className="block text-sm mb-2">Selecciona una fecha:</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="bg-slate-700 border border-slate-600 rounded px-3 py-2 text-white"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">Cargando...</div>
        ) : apod ? (
          <div className="space-y-6">
            {apod.media_type === 'image' ? (
              <img src={apod.url} alt={apod.title} className="w-full rounded-lg" />
            ) : (
              <iframe src={apod.url} className="w-full h-96 rounded-lg"></iframe>
            )}

            <div>
              <h3 className="text-2xl font-bold mb-2">{apod.title}</h3>
              <p className="text-gray-300 mb-4">{apod.date}</p>
              <p className="text-gray-300 leading-relaxed">{apod.explanation}</p>
            </div>

            {message && <div className="bg-green-600 text-white p-3 rounded">{message}</div>}
            <button
              onClick={handleAddFavorite}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-lg font-semibold"
            >
              ★ Agregar a Favoritos
            </button>
          </div>
        ) : (
          <div className="text-center py-12">No se encontró imagen para esta fecha</div>
        )}
      </div>
    </div>
  );
}
