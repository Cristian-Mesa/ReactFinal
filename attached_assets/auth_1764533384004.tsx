import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Loader2, Rocket } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { SpaceBackground } from "@/components/ui/space-background";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const loginSchema = z.object({
  username: z.string().min(3, "El usuario debe tener al menos 3 caracteres"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

const registerSchema = z.object({
  username: z.string().min(3, "El usuario debe tener al menos 3 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [registerError, setRegisterError] = useState<string | null>(null);
  const { login, register, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: "", password: "" },
  });

  const registerForm = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "" },
  });

  useEffect(() => {
    if (isLogin) {
      loginForm.reset();
    } else {
      registerForm.reset();
    }
  }, [isLogin, loginForm, registerForm]);

  async function onLoginSubmit(values: z.infer<typeof loginSchema>) {
    setLoginError(null);
    try {
      await login(values.username, values.password);
      toast.success("¡Bienvenido a Cosmic Voyager!");
      loginForm.reset();
      setLoginError(null);
      setTimeout(() => setLocation("/"), 100);
    } catch (error: any) {
      const errorMsg = error.message || "Error al iniciar sesión";
      setLoginError(errorMsg);
      toast.error(errorMsg);
    }
  }

  async function onRegisterSubmit(values: z.infer<typeof registerSchema>) {
    setRegisterError(null);
    try {
      await register(values.username, values.email, values.password);
      toast.success("¡Registro exitoso! Bienvenido a bordo.");
      registerForm.reset();
      setRegisterError(null);
      setTimeout(() => setLocation("/"), 100);
    } catch (error: any) {
      const errorMsg = error.message || "Error al registrarse";
      setRegisterError(errorMsg);
      toast.error(errorMsg);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 font-sans relative">
      <SpaceBackground />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 border border-primary/50 box-glow mb-4">
            <Rocket className="w-10 h-10 text-primary animate-pulse" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white tracking-wider text-glow">
            COSMIC<span className="text-primary">VOYAGER</span>
          </h1>
          <p className="text-muted-foreground font-light tracking-wide">Acceso Seguro a Terminal</p>
        </div>

        <Card className="glass-card border-white/10 overflow-hidden">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-display text-center text-white">
              {isLogin ? "Verificación de Identidad" : "Registro de Nuevo Cadete"}
            </CardTitle>
            <CardDescription className="text-center text-muted-foreground">
              Ingresa tus credenciales para acceder al sistema central
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full" onValueChange={(v) => setIsLogin(v === "login")}>
              <TabsList className="grid w-full grid-cols-2 mb-6 bg-black/40 border border-white/10">
                <TabsTrigger value="login" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Ingresar</TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">Registrarse</TabsTrigger>
              </TabsList>

              {/* LOGIN TAB */}
              <TabsContent value="login">
                {loginError && (
                  <div className="mb-4 p-3 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                    {loginError}
                  </div>
                )}
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                    <FormField
                      control={loginForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Nombre Clave (Usuario)</FormLabel>
                          <FormControl>
                            <Input placeholder="ej. CaminanteEstelar" {...field} className="bg-black/40 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={loginForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Código de Acceso (Contraseña)</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="••••••••" {...field} className="bg-black/40 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-bold tracking-wider mt-6"
                      disabled={isLoading}
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      INICIAR SECUENCIA DE LANZAMIENTO
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              {/* REGISTER TAB */}
              <TabsContent value="register">
                {registerError && (
                  <div className="mb-4 p-3 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
                    {registerError}
                  </div>
                )}
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                    <FormField
                      control={registerForm.control}
                      name="username"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Nombre Clave (Usuario)</FormLabel>
                          <FormControl>
                            <Input placeholder="ej. CaminanteEstelar" {...field} className="bg-black/40 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Enlace de Comunicación (Email)</FormLabel>
                          <FormControl>
                            <Input placeholder="cadete@nasa.gov" {...field} className="bg-black/40 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={registerForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Código de Acceso (Contraseña)</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="••••••••" {...field} className="bg-black/40 border-white/10 focus:border-primary/50 text-white placeholder:text-white/20" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-white font-bold tracking-wider mt-6"
                      disabled={isLoading}
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                      REGISTRAR CREDENCIALES
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
