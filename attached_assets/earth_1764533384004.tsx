import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const PLANETS_DATA = {
  mercury: {
    name: "Mercurio",
    emoji: "☿️",
    size: 0.8,
    color: "#8c7853",
    glow: "#b8860b",
    description: "El planeta más cercano al Sol. Extremadamente caliente en el lado diurno y frío en el nocturno.",
    stats: [
      { label: "Diámetro", value: "4,879 km" },
      { label: "Distancia al Sol", value: "57.9M km" },
      { label: "Temperatura", value: "430°C" },
    ],
    features: ["🌡️ Sin atmósfera", "⚡ Cráteres de impacto", "🔥 Muy cercano al Sol", "🌑 Rotación lenta"],
  },
  venus: {
    name: "Venus",
    emoji: "♀️",
    size: 1.9,
    color: "#ffc649",
    glow: "#ff8c00",
    description: "Gemelo de la Tierra pero con una atmósfera tóxica de dióxido de carbono. Es el planeta más caliente.",
    stats: [
      { label: "Diámetro", value: "12,104 km" },
      { label: "Distancia al Sol", value: "108.2M km" },
      { label: "Temperatura", value: "465°C" },
    ],
    features: ["💨 Atmósfera densa", "🌪️ Vientos extremos", "♀️ Rotación invertida", "☁️ Nubes ácidas"],
  },
  earth: {
    name: "Tierra",
    emoji: "🌍",
    size: 2,
    color: "#1a4d7a",
    glow: "#06b6d4",
    description: "Nuestro hogar. El único planeta conocido con vida, cubierto principalmente de océanos y atmósfera respirable.",
    stats: [
      { label: "Diámetro", value: "12,742 km" },
      { label: "Distancia al Sol", value: "149.6M km" },
      { label: "Temperatura", value: "15°C" },
    ],
    features: ["🌊 71% agua", "🧬 Vida abundante", "🌙 1 Luna", "💨 Atmósfera oxígeno"],
  },
  mars: {
    name: "Marte",
    emoji: "♂️",
    size: 1.1,
    color: "#e27b58",
    glow: "#ff6347",
    description: "El planeta rojo. Desértico y frío, es el principal candidato para colonización futura.",
    stats: [
      { label: "Diámetro", value: "6,779 km" },
      { label: "Distancia al Sol", value: "227.9M km" },
      { label: "Temperatura", value: "-65°C" },
    ],
    features: ["🔴 Óxido de hierro", "⛰️ Volcanes extintos", "🌬️ Tormentas de polvo", "🚀 Objetivo de exploración"],
  },
  jupiter: {
    name: "Júpiter",
    emoji: "♃",
    size: 4.5,
    color: "#c88b3a",
    glow: "#ffa500",
    description: "Gigante gaseoso más grande. Masa superior a todos los planetas combinados. Tiene fuertes tormentas.",
    stats: [
      { label: "Diámetro", value: "139,820 km" },
      { label: "Distancia al Sol", value: "778.5M km" },
      { label: "Temperatura", value: "-110°C" },
    ],
    features: ["🌪️ Gran Mancha Roja", "💨 Gigante gaseoso", "🛰️ 95 lunas", "⚡ Fuertes campos magnéticos"],
  },
  saturn: {
    name: "Saturno",
    emoji: "♄",
    size: 3.8,
    color: "#fad5a5",
    glow: "#daa520",
    hasRings: true,
    description: "Famoso por sus anillos de hielo y roca. Menos denso que el agua, flotaría en ella.",
    stats: [
      { label: "Diámetro", value: "116,460 km" },
      { label: "Distancia al Sol", value: "1,434M km" },
      { label: "Temperatura", value: "-140°C" },
    ],
    features: ["💍 Anillos espectaculares", "🌬️ Vientos superónicos", "🛰️ 146 lunas", "💨 Atmósfera de hidrógeno"],
  },
  uranus: {
    name: "Urano",
    emoji: "♅",
    size: 3.2,
    color: "#4fd0e7",
    glow: "#20b2aa",
    description: "Planeta helado que rota de lado. Compuesto principalmente de hielo y gases.",
    stats: [
      { label: "Diámetro", value: "50,724 km" },
      { label: "Distancia al Sol", value: "2,871M km" },
      { label: "Temperatura", value: "-195°C" },
    ],
    features: ["❄️ Planeta helado", "🔄 Rotación inclinada", "🛰️ 27 lunas", "💨 Hielo y gases"],
  },
  neptune: {
    name: "Neptuno",
    emoji: "♆",
    size: 3.1,
    color: "#4166f5",
    glow: "#1e90ff",
    description: "Vientos más fuertes del sistema solar. Gigante helado de color azul intenso.",
    stats: [
      { label: "Diámetro", value: "49,244 km" },
      { label: "Distancia al Sol", value: "4,495M km" },
      { label: "Temperatura", value: "-200°C" },
    ],
    features: ["🌪️ Vientos 2100 km/h", "❄️ Gigante helado", "🛰️ 14 lunas", "🌀 Gran Mancha Oscura"],
  },
};

interface PlanetMeshProps {
  planetKey: keyof typeof PLANETS_DATA;
}

function PlanetMesh({ planetKey }: PlanetMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Mesh>(null);
  const planet = PLANETS_DATA[planetKey];

  useEffect(() => {
    if (!meshRef.current) return;
    const animate = () => {
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.0005;
      }
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = planet.color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add some texture
    ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
    for (let i = 0; i < 100; i++) {
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        Math.random() * 30 + 10,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshPhongMaterial).map = texture;
      (meshRef.current.material as THREE.MeshPhongMaterial).needsUpdate = true;
    }
  }, [planetKey]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color={planet.glow} />

      <mesh ref={meshRef}>
        <sphereGeometry args={[planet.size, 64, 64]} />
        <meshPhongMaterial emissive="#0a0e27" />
      </mesh>

      {/* Glow effect */}
      <mesh>
        <sphereGeometry args={[planet.size + 0.05, 32, 32]} />
        <meshBasicMaterial color={planet.glow} transparent opacity={0.1} wireframe />
      </mesh>

      {/* Anillos para Saturno */}
      {planet.hasRings && (
        <mesh ref={ringsRef} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[planet.size + 0.8, planet.size + 0.3, 32, 100]} />
          <meshPhongMaterial
            color="#daa520"
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <PerspectiveCamera makeDefault position={[0, 0, planet.size * 3]} />
      <OrbitControls
        autoRotate
        autoRotateSpeed={2}
        enableZoom
        enablePan
        enableRotate
      />
    </>
  );
}

export default function PlanetsPage() {
  const [selectedPlanet, setSelectedPlanet] = useState<keyof typeof PLANETS_DATA>("earth");
  const planet = PLANETS_DATA[selectedPlanet];

  const planetKeys = Object.keys(PLANETS_DATA) as (keyof typeof PLANETS_DATA)[];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-white tracking-wide"
        >
          SISTEMA <span className="text-primary">SOLAR</span>
        </motion.h1>
        <p className="text-muted-foreground">Explora los 8 planetas del sistema solar</p>
      </div>

      {/* Planet Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2"
      >
        {planetKeys.map((key) => (
          <Button
            key={key}
            onClick={() => setSelectedPlanet(key)}
            variant={selectedPlanet === key ? "default" : "outline"}
            className={`transition-all ${
              selectedPlanet === key
                ? "bg-primary text-white border-primary"
                : "border-white/20 hover:border-primary/50 hover:text-primary"
            }`}
          >
            <span className="mr-2">{PLANETS_DATA[key].emoji}</span>
            {PLANETS_DATA[key].name}
          </Button>
        ))}
      </motion.div>

      {/* 3D Canvas */}
      <motion.div
        key={selectedPlanet}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative w-full h-screen max-h-[600px] rounded-2xl overflow-hidden border border-white/10 glass-card"
      >
        <Canvas>
          <PlanetMesh planetKey={selectedPlanet} />
        </Canvas>

        {/* Controls */}
        <div className="absolute bottom-6 left-6 text-sm text-muted-foreground space-y-2 pointer-events-none backdrop-blur-sm bg-black/40 p-4 rounded-lg">
          <p className="text-primary font-bold">Controles:</p>
          <p>🖱️ Arrastra para girar</p>
          <p>🔍 Rueda para zoom</p>
          <p>⏱️ Gira automáticamente</p>
        </div>

        {/* Info Cards */}
        <div className="absolute top-6 right-6 space-y-3 max-w-xs pointer-events-none">
          {planet.stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
              className="backdrop-blur-sm bg-black/40 p-3 rounded-lg border border-white/10"
            >
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-lg font-bold text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Description & Features */}
      <motion.div
        key={`desc-${selectedPlanet}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 gap-8"
      >
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-primary">{planet.name}</h3>
          <p className="text-sm text-white/80 leading-relaxed">{planet.description}</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-display font-bold text-secondary">Características</h3>
          <ul className="text-sm text-white/80 space-y-2">
            {planet.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
