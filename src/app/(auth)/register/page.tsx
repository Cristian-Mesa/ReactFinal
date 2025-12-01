"use client";

import { SpaceBackground } from "@/components/ui/space-background";
import { RegisterForm } from "@/features/auth/RegisterForm";
import { Rocket } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <SpaceBackground />
      <div className="relative z-10 w-full space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-blue-600/10 border border-blue-600/50">
            <Rocket className="w-10 h-10 text-blue-400 animate-pulse" />
          </div>
          <h1 className="text-4xl font-bold text-white">COSMIC<span className="text-blue-400">VOYAGER</span></h1>
          <p className="text-slate-400 font-light">Registro de Nuevo Cadete</p>
        </div>

        <div className="flex justify-center">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
