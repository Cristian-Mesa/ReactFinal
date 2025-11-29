import { Suspense, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Text, Html } from "@react-three/drei";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Info, Move3d } from "lucide-react";
import * as THREE from "three";

interface PlanetData {
  name: string;
  radius: number;
  distance: number;
  color: string;
  orbitSpeed: number;
  rotationSpeed: number;
  description: string;
  diameter: string;
  distanceFromSun: string;
  moons: number;
  composition: string;
}

const planets: PlanetData[] = [
  {
    name: "Mercury",
    radius: 0.4,
    distance: 8,
    color: "#b0b0b0",
    orbitSpeed: 0.04,
    rotationSpeed: 0.005,
    description: "The smallest and innermost planet in the Solar System.",
    diameter: "4,879 km",
    distanceFromSun: "57.9 million km",
    moons: 0,
    composition: "Iron, silicate rock",
  },
  {
    name: "Venus",
    radius: 0.9,
    distance: 12,
    color: "#e6c18a",
    orbitSpeed: 0.015,
    rotationSpeed: 0.002,
    description: "Often called Earth's twin due to similar size and mass.",
    diameter: "12,104 km",
    distanceFromSun: "108.2 million km",
    moons: 0,
    composition: "CO2 atmosphere, volcanic rock",
  },
  {
    name: "Earth",
    radius: 1,
    distance: 16,
    color: "#4a90d9",
    orbitSpeed: 0.01,
    rotationSpeed: 0.02,
    description: "Our home planet, the only known world with life.",
    diameter: "12,742 km",
    distanceFromSun: "149.6 million km",
    moons: 1,
    composition: "Iron core, silicate mantle",
  },
  {
    name: "Mars",
    radius: 0.5,
    distance: 20,
    color: "#c1440e",
    orbitSpeed: 0.008,
    rotationSpeed: 0.018,
    description: "The Red Planet, with the largest volcano in the Solar System.",
    diameter: "6,779 km",
    distanceFromSun: "227.9 million km",
    moons: 2,
    composition: "Iron oxide, basalt",
  },
  {
    name: "Jupiter",
    radius: 2.5,
    distance: 28,
    color: "#d8ca9d",
    orbitSpeed: 0.002,
    rotationSpeed: 0.04,
    description: "The largest planet, with a famous Great Red Spot storm.",
    diameter: "139,820 km",
    distanceFromSun: "778.5 million km",
    moons: 95,
    composition: "Hydrogen, helium gas giant",
  },
  {
    name: "Saturn",
    radius: 2,
    distance: 36,
    color: "#e8d7a7",
    orbitSpeed: 0.0009,
    rotationSpeed: 0.038,
    description: "Famous for its stunning ring system made of ice and rock.",
    diameter: "116,460 km",
    distanceFromSun: "1.4 billion km",
    moons: 146,
    composition: "Hydrogen, helium with rings",
  },
  {
    name: "Uranus",
    radius: 1.5,
    distance: 44,
    color: "#a8d8e8",
    orbitSpeed: 0.0004,
    rotationSpeed: 0.03,
    description: "An ice giant that rotates on its side.",
    diameter: "50,724 km",
    distanceFromSun: "2.9 billion km",
    moons: 28,
    composition: "Water, methane, ammonia ice",
  },
  {
    name: "Neptune",
    radius: 1.4,
    distance: 52,
    color: "#4b70dd",
    orbitSpeed: 0.0001,
    rotationSpeed: 0.032,
    description: "The windiest planet with speeds up to 2,100 km/h.",
    diameter: "49,244 km",
    distanceFromSun: "4.5 billion km",
    moons: 16,
    composition: "Water, methane, ammonia ice",
  },
];

function Sun({ onClick }: { onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} onClick={onClick}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshBasicMaterial color="#ffd700" />
      <pointLight intensity={2} distance={100} color="#ffd700" />
    </mesh>
  );
}

function Planet({ planet, onSelect }: { planet: PlanetData; onSelect: (planet: PlanetData) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += planet.orbitSpeed;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += planet.rotationSpeed;
    }
  });

  return (
    <group ref={orbitRef}>
      {/* Orbit line */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[planet.distance - 0.05, planet.distance + 0.05, 128]} />
        <meshBasicMaterial color="#ffffff" opacity={0.1} transparent side={THREE.DoubleSide} />
      </mesh>

      {/* Planet */}
      <mesh
        ref={meshRef}
        position={[planet.distance, 0, 0]}
        onClick={() => onSelect(planet)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[planet.radius, 32, 32]} />
        <meshStandardMaterial
          color={planet.color}
          emissive={hovered ? planet.color : "#000000"}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
        {hovered && (
          <Html distanceFactor={15} position={[0, planet.radius + 1, 0]}>
            <div className="px-2 py-1 rounded bg-card/90 backdrop-blur-sm text-sm font-medium whitespace-nowrap">
              {planet.name}
            </div>
          </Html>
        )}
      </mesh>

      {/* Saturn's rings */}
      {planet.name === "Saturn" && (
        <mesh position={[planet.distance, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
          <ringGeometry args={[planet.radius * 1.4, planet.radius * 2.2, 64]} />
          <meshBasicMaterial color="#c9b896" opacity={0.7} transparent side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

function Scene({ onSelectPlanet }: { onSelectPlanet: (planet: PlanetData | null) => void }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <Stars radius={200} depth={100} count={5000} factor={4} saturation={0} fade speed={1} />
      <Sun onClick={() => onSelectPlanet(null)} />
      {planets.map((planet) => (
        <Planet key={planet.name} planet={planet} onSelect={onSelectPlanet} />
      ))}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={10}
        maxDistance={100}
        autoRotate
        autoRotateSpeed={0.2}
      />
    </>
  );
}

export default function SolarSystem() {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [showInstructions, setShowInstructions] = useState(true);

  return (
    <div className="min-h-screen relative z-10" data-testid="page-solar-system">
      {/* 3D Canvas */}
      <div className="fixed inset-0 pt-16">
        <Canvas
          camera={{ position: [0, 30, 50], fov: 60 }}
          style={{ background: "#000" }}
          data-testid="canvas-solar-system"
        >
          <Suspense fallback={null}>
            <Scene onSelectPlanet={setSelectedPlanet} />
          </Suspense>
        </Canvas>
      </div>

      {/* Instructions Panel */}
      {showInstructions && (
        <Card className="fixed top-24 left-4 p-4 glass max-w-xs animate-fade-in z-20" data-testid="card-instructions">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Move3d className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-display font-semibold mb-1">Explore the Solar System</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Drag to rotate the view</li>
                  <li>Scroll to zoom in/out</li>
                  <li>Click a planet for info</li>
                </ul>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="flex-shrink-0 -mt-1 -mr-1"
              onClick={() => setShowInstructions(false)}
              data-testid="button-close-instructions"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* Planet Info Panel */}
      {selectedPlanet && (
        <Card className="fixed top-24 right-4 p-6 glass max-w-sm animate-slide-in-left z-20" data-testid="card-planet-info">
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-full flex-shrink-0"
              style={{ backgroundColor: selectedPlanet.color }}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedPlanet(null)}
              data-testid="button-close-planet-info"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <h2 className="font-display text-2xl font-bold mb-2" data-testid="text-planet-name">
            {selectedPlanet.name}
          </h2>
          <p className="text-muted-foreground mb-4" data-testid="text-planet-description">
            {selectedPlanet.description}
          </p>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Diameter</span>
              <span className="font-mono" data-testid="text-planet-diameter">{selectedPlanet.diameter}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Distance from Sun</span>
              <span className="font-mono" data-testid="text-planet-distance">{selectedPlanet.distanceFromSun}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Known Moons</span>
              <span className="font-mono" data-testid="text-planet-moons">{selectedPlanet.moons}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Composition</span>
              <span className="font-mono text-right max-w-[180px]" data-testid="text-planet-composition">{selectedPlanet.composition}</span>
            </div>
          </div>
        </Card>
      )}

      {/* Show Instructions Button */}
      {!showInstructions && (
        <Button
          variant="outline"
          size="icon"
          className="fixed top-24 left-4 glass z-20"
          onClick={() => setShowInstructions(true)}
          data-testid="button-show-instructions"
        >
          <Info className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}
