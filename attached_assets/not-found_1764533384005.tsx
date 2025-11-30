import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpaceBackground } from "@/components/ui/space-background";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      <SpaceBackground />
      
      <div className="relative z-10 text-center space-y-6 p-6 max-w-md mx-auto">
        <div className="flex justify-center">
          <AlertTriangle className="h-24 w-24 text-destructive animate-pulse" />
        </div>
        
        <h1 className="text-6xl font-bold text-white font-display tracking-wider">404</h1>
        <h2 className="text-2xl font-semibold text-muted-foreground">Señal Perdida</h2>
        
        <p className="text-muted-foreground">
          Hemos perdido contacto con ese sector. Las coordenadas que ingresaste no corresponden a ningún sistema conocido en nuestra base de datos.
        </p>

        <div className="pt-6">
          <Link href="/">
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold tracking-widest">
              REGRESAR A LA BASE
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
