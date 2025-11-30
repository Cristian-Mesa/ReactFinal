import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Rocket, Image as ImageIcon, LogOut, LayoutDashboard, Globe, Star, User, Earth } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { SpaceBackground } from "@/components/ui/space-background";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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
      <motion.aside 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 hidden md:flex flex-col glass border-r border-white/10 h-screen sticky top-0 z-50"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary/20 p-2 rounded-lg border border-primary/50 box-glow">
            <Rocket className="text-primary w-6 h-6" />
          </div>
          <h1 className="font-display font-bold text-xl tracking-wider text-white">
            COSMIC<span className="text-primary">VOYAGER</span>
          </h1>
        </div>

        <Separator className="bg-white/10" />

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group cursor-pointer ${
                  isActive 
                    ? "bg-primary/20 border border-primary/50 text-primary shadow-[0_0_15px_rgba(6,182,212,0.3)]" 
                    : "hover:bg-white/5 hover:text-white text-muted-foreground"
                }`}>
                  <item.icon className={`w-5 h-5 ${isActive ? "animate-pulse" : "group-hover:text-primary"}`} />
                  <span className="font-medium tracking-wide">{item.label}</span>
                  {isActive && <Star className="w-3 h-3 ml-auto fill-primary text-primary animate-spin-slow" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 bg-black/20">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold font-display text-xs border border-white/20">
              {user?.username.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.username}</p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.role === "admin" ? "Almirante de Flota" : "Cadete Espacial"}
              </p>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full border-white/10 hover:bg-destructive/20 hover:text-destructive hover:border-destructive/50 transition-colors"
            onClick={() => logout()}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Abortar Misión
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="max-w-7xl mx-auto p-6 md:p-10 pb-20">
          {children}
        </div>
      </main>
    </div>
  );
}
