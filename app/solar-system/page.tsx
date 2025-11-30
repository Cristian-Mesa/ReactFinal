"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { Zap, Info } from "lucide-react";

const PLANETS = [
  {
    name: "Mercurio",
    emoji: "☿️",
    diameter: "4,879 km",
    distance: "57.9M km",
    temperature: "430°C",
    description: "El planeta más cercano al Sol. Extremadamente caliente en el lado diurno y frío en el nocturno.",
    features: ["Sin atmósfera", "Cráteres de impacto", "Muy cercano al Sol", "Rotación lenta"],
    color: "#8c7853",
  },
  {
    name: "Venus",
    emoji: "♀️",
    diameter: "12,104 km",
    distance: "108.2M km",
    temperature: "465°C",
    description: "Gemelo de la Tierra pero con una atmósfera tóxica de dióxido de carbono. Es el planeta más caliente.",
    features: ["Atmósfera densa", "Vientos extremos", "Rotación invertida", "Nubes ácidas"],
    color: "#ffc649",
  },
  {
    name: "Tierra",
    emoji: "🌍",
    diameter: "12,742 km",
    distance: "149.6M km",
    temperature: "15°C",
    description: "Nuestro hogar. El único planeta conocido con vida, cubierto principalmente de océanos y atmósfera respirable.",
    features: ["71% agua", "Vida abundante", "1 Luna", "Atmósfera oxígeno"],
    color: "#1a4d7a",
  },
  {
    name: "Marte",
    emoji: "♂️",
    diameter: "6,779 km",
    distance: "227.9M km",
    temperature: "-65°C",
    description: "El planeta rojo. Desértico y frío, es el principal candidato para colonización futura.",
    features: ["Óxido de hierro", "Volcanes extintos", "Tormentas de polvo", "Objetivo de exploración"],
    color: "#e27b58",
  },
  {
    name: "Júpiter",
    emoji: "♃",
    diameter: "139,820 km",
    distance: "778.5M km",
    temperature: "-110°C",
    description: "Gigante gaseoso más grande. Masa superior a todos los planetas combinados. Tiene fuertes tormentas.",
    features: ["Gran Mancha Roja", "Gigante gaseoso", "95 lunas", "Fuertes campos magnéticos"],
    color: "#c88b3a",
  },
  {
    name: "Saturno",
    emoji: "♄",
    diameter: "116,460 km",
    distance: "1,434M km",
    temperature: "-140°C",
    description: "Famoso por sus anillos de hielo y roca. Menos denso que el agua, flotaría en ella.",
    features: ["Anillos espectaculares", "Vientos superónicos", "146 lunas", "Atmósfera de hidrógeno"],
    color: "#fad5a5",
  },
  {
    name: "Urano",
    emoji: "♅",
    diameter: "50,724 km",
    distance: "2,871M km",
    temperature: "-195°C",
    description: "Planeta helado que rota de lado. Compuesto principalmente de hielo y gases.",
    features: ["Planeta helado", "Rotación inclinada", "27 lunas", "Hielo y gases"],
    color: "#4fd0e7",
  },
  {
    name: "Neptuno",
    emoji: "♆",
    diameter: "49,244 km",
    distance: "4,495M km",
    temperature: "-200°C",
    description: "Vientos más fuertes del sistema solar. Gigante helado de color azul intenso.",
    features: ["Vientos 2100 km/h", "Gigante helado", "14 lunas", "Gran Mancha Oscura"],
    color: "#4166f5",
  },
];

export default function SolarSystemPage() {
  const [selectedPlanet, setSelectedPlanet] = useState(PLANETS[2]); // Tierra por defecto

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold text-white tracking-wide">
            SISTEMA <span className="text-blue-400">SOLAR</span>
          </h1>
          <p className="text-slate-400">Explora los 8 planetas del sistema solar</p>
        </div>

        {/* Planet Selector */}
        <div className="flex flex-wrap gap-2">
          {PLANETS.map((planet) => (
            <button
              key={planet.name}
              onClick={() => setSelectedPlanet(planet)}
              className={`px-4 py-2 rounded-lg transition-all font-semibold ${
                selectedPlanet.name === planet.name
                  ? "bg-blue-600 text-white border border-blue-600"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600"
              }`}
            >
              <span className="mr-2">{planet.emoji}</span>
              {planet.name}
            </button>
          ))}
        </div>

        {/* Planet Details */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Visualization */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur flex items-center justify-center min-h-96">
            <div className="text-center">
              <div
                className="text-[120px] mx-auto mb-6 inline-block"
                style={{
                  filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))",
                }}
              >
                {selectedPlanet.emoji}
              </div>
              <h2 className="text-3xl font-bold text-white">
                {selectedPlanet.name}
              </h2>
              <p className="text-slate-400 text-sm mt-2">
                Sistema Solar
              </p>
            </div>
          </div>

          {/* Information */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Diámetro", value: selectedPlanet.diameter },
                { label: "Distancia al Sol", value: selectedPlanet.distance },
                { label: "Temperatura", value: selectedPlanet.temperature },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur text-center"
                >
                  <p className="text-xs text-slate-400 font-semibold mb-1">
                    {stat.label}
                  </p>
                  <p className="text-lg font-bold text-blue-400">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedPlanet.description}
              </p>
            </div>

            {/* Features */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                Características
              </h3>
              <ul className="space-y-2">
                {selectedPlanet.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-slate-300 text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-600/50 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">¿Sabías que?</h3>
              <p className="text-slate-300 text-sm">
                {selectedPlanet.name === "Tierra"
                  ? "La Tierra es el único planeta conocido que alberga vida. Nuestro planeta tiene aproximadamente 4.54 mil millones de años de antigüedad."
                  : selectedPlanet.name === "Saturno"
                  ? "Los anillos de Saturno están compuestos principalmente de hielo y roca. Podrían desaparecer en los próximos 100-200 millones de años."
                  : selectedPlanet.name === "Júpiter"
                  ? "Júpiter es tan grande que podrían caber 1,321 Tierras dentro de su volumen. Tiene una Gran Mancha Roja que es una tormenta que ha durado siglos."
                  : selectedPlanet.name === "Marte"
                  ? "Marte tiene el volcán más grande del sistema solar: el Olimpo Mons, que es 2.5 veces más alto que el Monte Everest."
                  : "Cada planeta tiene características únicas que lo hacen especial en nuestro sistema solar."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
