'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      setIsAuthenticated(res.ok);
    } catch (error) {
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Cargando...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <nav className="border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <h1 className="text-2xl font-bold">🚀 NASA Space</h1>
          <div className="space-x-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>
                <Link href="/profile" className="hover:text-blue-400">Perfil</Link>
                <button onClick={() => window.location.href = '/api/auth/logout'} className="bg-red-600 px-4 py-2 rounded">Salir</button>
              </>
            ) : (
              <>
                <Link href="/login" className="hover:text-blue-400">Iniciar Sesión</Link>
                <Link href="/register" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">Registrarse</Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-5xl font-bold mb-4">Explora el Espacio</h2>
        <p className="text-xl text-gray-300 mb-8">Descubre imágenes diarias de la NASA y gestiona tus favoritos</p>
        {isAuthenticated ? (
          <Link href="/dashboard" className="bg-blue-600 px-8 py-3 rounded text-lg hover:bg-blue-700">
            Ir al Dashboard
          </Link>
        ) : (
          <Link href="/register" className="bg-blue-600 px-8 py-3 rounded text-lg hover:bg-blue-700">
            Comenzar Ahora
          </Link>
        )}
      </div>
    </div>
  );
}
