"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { SpaceBackground } from "@/components/ui/space-background";
import { Rocket, Loader } from "lucide-react";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register, isLoading } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await register(username, email, password);
      router.push("/");
    } catch (err) {
      setError("Error al registrarse");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <SpaceBackground />
      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-blue-600/10 border border-blue-600/50">
            <Rocket className="w-10 h-10 text-blue-400 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-wider">
            COSMIC<span className="text-blue-400">VOYAGER</span>
          </h1>
          <p className="text-slate-400 font-light">Registro de Nuevo Cadete</p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 backdrop-blur">
          <h2 className="text-2xl font-bold text-center text-white mb-6">
            Crear Nueva Cuenta
          </h2>

          {error && (
            <div className="mb-4 p-3 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Nombre Clave (Usuario)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ej. CaminanteEstelar"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Enlace de Comunicación (Email)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cadete@nasa.gov"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Código de Acceso (Contraseña)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 transition"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Registrando...
                </>
              ) : (
                "REGISTRAR CREDENCIALES"
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-slate-400">
            ¿Ya tienes cuenta?{" "}
            <Link href="/auth/login" className="text-blue-400 hover:text-blue-300">
              Inicia sesión
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
