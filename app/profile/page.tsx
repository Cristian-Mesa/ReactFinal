'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface User {
  id: string;
  email: string;
  name?: string;
}

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (!res.ok) {
        router.push('/login');
        return;
      }
      const data = await res.json();
      setUser(data);
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Cargando...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <nav className="border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🚀 NASA Space</h1>
          <div className="space-x-4">
            <Link href="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            <Link href="/favorites" className="hover:text-blue-400">Favoritos</Link>
            <button onClick={() => window.location.href = '/api/auth/logout'} className="bg-red-600 px-4 py-2 rounded">Salir</button>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold mb-8">Mi Perfil</h2>
        
        {user && (
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 space-y-4">
            <div>
              <label className="text-sm text-gray-400">Nombre</label>
              <p className="text-xl">{user.name || 'No especificado'}</p>
            </div>
            <div>
              <label className="text-sm text-gray-400">Email</label>
              <p className="text-xl">{user.email}</p>
            </div>
            <div>
              <label className="text-sm text-gray-400">ID de Usuario</label>
              <p className="text-sm text-gray-500">{user.id}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
