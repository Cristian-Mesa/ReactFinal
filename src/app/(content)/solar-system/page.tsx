"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Zap, Info } from "lucide-react";

const PLANETS = [
  { name: "Mercurio", diameter: "4,879 km", distance: "57.9M km", temp: "430°C", desc: "El planeta más cercano al Sol.", features: ["Sin atmósfera", "Cráteres", "Muy cercano", "Rotación lenta"] },
  { name: "Venus", diameter: "12,104 km", distance: "108.2M km", temp: "465°C", desc: "Gemelo de la Tierra con atmósfera tóxica.", features: ["Atmósfera densa", "Vientos extremos", "Rotación invertida", "Nubes ácidas"] },
  { name: "Tierra", diameter: "12,742 km", distance: "149.6M km", temp: "15°C", desc: "Nuestro hogar. Único con vida.", features: ["71% agua", "Vida abundante", "1 Luna", "Atmósfera oxígeno"] },
  { name: "Marte", diameter: "6,779 km", distance: "227.9M km", temp: "-65°C", desc: "Desértico. Principal candidato para colonización.", features: ["Óxido de hierro", "Volcanes extintos", "Tormentas", "Exploración"] },
  { name: "Júpiter", diameter: "139,820 km", distance: "778.5M km", temp: "-110°C", desc: "Gigante gaseoso más grande.", features: ["Gran Mancha Roja", "Gigante gaseoso", "95 lunas", "Campos magnéticos"] },
  { name: "Saturno", diameter: "116,460 km", distance: "1,434M km", temp: "-140°C", desc: "Famoso por sus anillos.", features: ["Anillos espectaculares", "Vientos superónicos", "146 lunas", "Atmósfera H₂"] },
  { name: "Urano", diameter: "50,724 km", distance: "2,871M km", temp: "-195°C", desc: "Planeta helado que rota de lado.", features: ["Helado", "Rotación inclinada", "27 lunas", "Hielo y gases"] },
  { name: "Neptuno", diameter: "49,244 km", distance: "4,495M km", temp: "-200°C", desc: "Vientos más fuertes.", features: ["Vientos 2100 km/h", "Gigante helado", "14 lunas", "Mancha Oscura"] },
];

const FACTS = {
  Tierra: "La Tierra es único con vida. ~4.54 mil millones años.",
  Saturno: "Los anillos desaparecerán en 100-200 millones años.",
  Júpiter: "1,321 Tierras caben en su volumen.",
  Marte: "Olimpo Mons es 2.5x más alto que el Everest.",
};

export default function SolarSystemPage() {
  const [selected, setSelected] = useState(PLANETS[2]);

  return (
    <AppLayout>
      <div className="space-y-8">
        <div><h1 className="text-4xl font-bold text-white">SISTEMA <span className="text-blue-400">SOLAR</span></h1></div>
        
        <div className="flex flex-wrap gap-2">
          {PLANETS.map((p) => (
            <button
              key={p.name}
              onClick={() => setSelected(p)}
              className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                selected.name === p.name ? "bg-blue-600 text-white border border-blue-600" : "bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="text-[120px] mx-auto mb-6">
                {selected.name === "Mercurio" ? "🪨" : selected.name === "Venus" ? "🟡" : selected.name === "Tierra" ? "🌍" : selected.name === "Marte" ? "🔴" : selected.name === "Júpiter" ? "🟠" : selected.name === "Saturno" ? "💫" : selected.name === "Urano" ? "🔵" : "🌀"}
              </div>
              <h2 className="text-3xl font-bold text-white">{selected.name}</h2>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[{ label: "Diámetro", v: selected.diameter }, { label: "Distancia", v: selected.distance }, { label: "Temp", v: selected.temp }].map((s) => (
                <div key={s.label} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur text-center">
                  <p className="text-xs text-slate-400 font-semibold mb-1">{s.label}</p>
                  <p className="text-lg font-bold text-blue-400">{s.v}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
              <p className="text-slate-300 text-sm">{selected.desc}</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                Características
              </h3>
              <ul className="space-y-2">
                {selected.features.map((f) => (
                  <li key={f} className="text-slate-300 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/50 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">¿Sabías que?</h3>
              <p className="text-slate-300 text-sm">{FACTS[selected.name as keyof typeof FACTS] || "Cada planeta es especial."}</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
