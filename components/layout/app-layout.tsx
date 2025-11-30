"use client";

import { Link, useLocation } from "wouter";
import { Rocket, Image as ImageIcon, LogOut, LayoutDashboard, Globe, Star, User, Earth } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { SpaceBackground } from "@/components/ui/space-background";
import { useState } from "react";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { logout, user } = useAuth();

  const navItems = [
    { href: "/", icon: LayoutDashboard, label: "Control de Misión" },
    { href: "/gallery", icon: ImageIcon, label: "Galería Espacial" },
    { href: "/earth", icon: Earth, label: "Planeta Tierra" },
    { href: "/profile", icon: User, label: "Mi Perfil" },
    ...(user?.role === "admin" ? [{ href: "/admin", icon: Star, label: "Comando Admin" }] : []),
  ];

  return (
    <div className="min-h-screen flex text-foreground font-sans">
      <SpaceBackground />
      
      {/* Sidebar */}
      <aside className="w-64 hidden md:flex flex-col bg-slate-900/50 border-r border-slate-700 h-screen sticky top-0 z-50 backdrop-blur">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-600/50">
            <Rocket className="text-blue-400 w-6 h-6" />
          </div>
          <h1 className="font-bold text-xl tracking-wider text-white">
            COSMIC<span className="text-blue-400">VOYAGER</span>
          </h1>
        </div>

        <div className="border-t border-slate-700" />

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group cursor-pointer ${
                  isActive 
                    ? "bg-blue-600/20 border border-blue-600/50 text-blue-400" 
                    : "hover:bg-white/5 hover:text-white text-slate-400"
                }`}>
                  <item.icon className={`w-5 h-5 ${isActive ? "animate-pulse" : "group-hover:text-blue-400"}`} />
                  <span className="font-medium tracking-wide">{item.label}</span>
                  {isActive && <Star className="w-3 h-3 ml-auto fill-blue-400 text-blue-400" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-700 bg-slate-800/50">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-cyan-400 flex items-center justify-center font-bold text-xs border border-white/20">
              {user?.username.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.username}</p>
              <p className="text-xs text-slate-400 truncate">
                {user?.role === "admin" ? "Almirante de Flota" : "Cadete Espacial"}
              </p>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="w-full px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/50 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Abortar Misión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-7xl mx-auto p-6 md:p-10 pb-20">
          {children}
        </div>
      </main>
    </div>
  );
}
