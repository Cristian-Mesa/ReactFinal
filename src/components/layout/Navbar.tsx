"use client";

import Link from "next/link";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "next/navigation";
import { Menu, X, LogOut } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
    setIsOpen(false);
  };

  return (
    <nav className="bg-slate-900/50 border-b border-slate-700 sticky top-0 z-50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          🚀 Explorer
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-slate-300 hover:text-white transition">
            Home
          </Link>
          {isAuthenticated && (
            <>
              <Link href="/gallery" className="text-slate-300 hover:text-white transition">
                Galería
              </Link>
              <Link href="/solar-system" className="text-slate-300 hover:text-white transition">
                Sistema Solar
              </Link>
              <Link href="/favorites" className="text-slate-300 hover:text-white transition">
                Favoritos
              </Link>
              <Link href="/profile" className="text-slate-300 hover:text-white transition">
                Perfil
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Logout
              </button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link href="/login" className="text-slate-300 hover:text-white transition">
                Login
              </Link>
              <Link href="/register" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700 p-4 space-y-3">
          <Link
            href="/"
            className="block text-slate-300 hover:text-white transition py-2"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          {isAuthenticated && (
            <>
              <Link
                href="/gallery"
                className="block text-slate-300 hover:text-white transition py-2"
                onClick={() => setIsOpen(false)}
              >
                Galería
              </Link>
              <Link
                href="/solar-system"
                className="block text-slate-300 hover:text-white transition py-2"
                onClick={() => setIsOpen(false)}
              >
                Sistema Solar
              </Link>
              <Link
                href="/favorites"
                className="block text-slate-300 hover:text-white transition py-2"
                onClick={() => setIsOpen(false)}
              >
                Favoritos
              </Link>
              <Link
                href="/profile"
                className="block text-slate-300 hover:text-white transition py-2"
                onClick={() => setIsOpen(false)}
              >
                Perfil
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Logout
              </button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Link
                href="/login"
                className="block text-slate-300 hover:text-white transition py-2"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
