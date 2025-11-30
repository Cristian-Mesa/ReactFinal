"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuthStore } from "@/stores/authStore";
import { useFavoritesStore } from "@/stores/favoritesStore";
import { nasaService } from "@/services/nasa";
import type { NasaApod } from "@/types/nasa";
import { Heart, Search, Loader } from "lucide-react";

export default function Home() {
  const [apods, setApods] = useState<NasaApod[]>([]);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchType, setSearchType] = useState<"today" | "random" | "range">("today");
  const { isAuthenticated } = useAuthStore();
  const { addFavorite, removeFavorite, isFavorite } = useFavoritesStore();

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    fetchToday();
  }, []);

  const fetchToday = async () => {
    try {
      setLoading(true);
      const data = await nasaService.getApod();
      setApods([data]);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRandom = async () => {
    try {
      setLoading(true);
      const data = await nasaService.getRandomApod(10);
      setApods(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRange = async () => {
    if (!startDate || !endDate) {
      alert("Please select both start and end dates");
      return;
    }

    try {
      setLoading(true);
      const data = await nasaService.getApodRange(startDate, endDate);
      setApods(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (searchType === "today") {
      fetchToday();
    } else if (searchType === "random") {
      fetchRandom();
    } else if (searchType === "range") {
      fetchRange();
    }
  };

  const handleFavorite = (apod: NasaApod) => {
    if (isFavorite(apod.date)) {
      removeFavorite(apod.date);
    } else {
      addFavorite({
        ...apod,
        id: apod.date,
        savedAt: new Date().toISOString(),
      });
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
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search Section */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Search className="w-6 h-6 text-blue-400" />
            Search NASA Images
          </h2>

          {/* Search Type Tabs */}
          <div className="flex gap-3 mb-6 flex-wrap">
            {(["today", "random", "range"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type)}
                className={`px-4 py-2 rounded-lg font-semibold transition capitalize ${
                  searchType === type
                    ? "bg-blue-600 text-white"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {type === "today" ? "Today's Image" : type === "random" ? "Random Images" : "Date Range"}
              </button>
            ))}
          </div>

          {/* Search Options */}
          <div className="space-y-4">
            {searchType === "range" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    max={today}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    max={today}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>
            )}

            <button
              onClick={handleSearch}
              disabled={loading}
              className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  Search
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {loading ? (
          <div className="text-center py-20 text-slate-300">
            <Loader className="w-12 h-12 animate-spin mx-auto mb-4" />
            <p>Loading cosmic wonders...</p>
          </div>
        ) : apods.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <p className="text-xl">No images found</p>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              {apods.length} Result{apods.length !== 1 ? "s" : ""} Found
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apods.map((apod) => (
                <div
                  key={apod.date}
                  className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-slate-600 transition group flex flex-col"
                >
                  {/* Image Container */}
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
                    {isAuthenticated && (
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
                    )}
                  </div>

                  {/* Content */}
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
          </div>
        )}
      </div>
    </div>
  );
}
