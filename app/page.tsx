"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { nasaService } from "@/services/nasa";
import type { NasaApod } from "@/types/nasa";

export default function Home() {
  const [apod, setApod] = useState<NasaApod | null>(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    fetchApod();
  }, []);

  const fetchApod = async () => {
    try {
      setLoading(true);
      const data = await nasaService.getApod();
      setApod(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center space-y-6 max-w-md">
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-white">Today's Discovery</h1>
          <button
            onClick={fetchApod}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-300">
            Loading celestial wonders...
          </div>
        ) : apod ? (
          <div className="space-y-6">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              {apod.media_type === "image" ? (
                <img
                  src={apod.url}
                  alt={apod.title}
                  className="w-full h-auto object-cover"
                />
              ) : (
                <iframe
                  src={apod.url}
                  className="w-full h-96"
                  title={apod.title}
                  allowFullScreen
                />
              )}
            </div>
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-700">
              <h2 className="text-3xl font-bold text-white mb-2">{apod.title}</h2>
              <p className="text-sm text-slate-400 mb-4">{apod.date}</p>
              {apod.copyright && (
                <p className="text-sm text-slate-400 mb-4">
                  © {apod.copyright}
                </p>
              )}
              <p className="text-slate-200 leading-relaxed">
                {apod.explanation}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
