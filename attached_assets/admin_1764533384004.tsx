import { motion } from "framer-motion";
import { Users, Database, Server, Activity, ShieldAlert, UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Mock Data for Admin Dashboard
const mockUsers = [
  { id: 1, username: "StarWalker", email: "star@nasa.gov", role: "admin", status: "activo", lastActive: "hace 2 min" },
  { id: 2, username: "CosmicRay", email: "ray@space.net", role: "user", status: "activo", lastActive: "hace 1 hora" },
  { id: 3, username: "NebulaSurfer", email: "nebula@void.com", role: "user", status: "offline", lastActive: "hace 2 días" },
  { id: 4, username: "MarsRover", email: "rover@jpl.nasa.gov", role: "bot", status: "mantenimiento", lastActive: "hace 5 min" },
  { id: 5, username: "VoidGazer", email: "void@deep.space", role: "user", status: "activo", lastActive: "Justo ahora" },
];

export default function AdminPanel() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-white tracking-wide"
        >
          CENTRO DE <span className="text-destructive">COMANDO</span>
        </motion.h1>
        <p className="text-muted-foreground">Administración del Sistema y Gestión de Personal</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Usuarios Totales", value: "1,284", icon: Users, color: "text-primary" },
          { label: "Sesiones Activas", value: "342", icon: Activity, color: "text-green-400" },
          { label: "Carga de Base de Datos", value: "42%", icon: Database, color: "text-secondary" },
          { label: "Salud del Sistema", value: "98.9%", icon: Server, color: "text-blue-400" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="glass-card border-white/10">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-white font-display mt-1">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-full bg-white/5 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="glass-card border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold text-white">Registro de Personal</CardTitle>
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/20">
              <UserPlus className="w-4 h-4 mr-2" /> Añadir Personal
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-white/10 hover:bg-white/5">
                  <TableHead className="text-muted-foreground">Nombre Clave</TableHead>
                  <TableHead className="text-muted-foreground">Rol</TableHead>
                  <TableHead className="text-muted-foreground">Estado</TableHead>
                  <TableHead className="text-muted-foreground">Último Contacto</TableHead>
                  <TableHead className="text-right text-muted-foreground">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockUsers.map((user) => (
                  <TableRow key={user.id} className="border-white/10 hover:bg-white/5">
                    <TableCell className="font-medium text-white">
                      <div className="flex flex-col">
                        <span>{user.username}</span>
                        <span className="text-xs text-muted-foreground">{user.email}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`
                        ${user.role === 'admin' ? 'border-destructive text-destructive bg-destructive/10' : ''}
                        ${user.role === 'user' ? 'border-primary text-primary bg-primary/10' : ''}
                        ${user.role === 'bot' ? 'border-secondary text-secondary bg-secondary/10' : ''}
                      `}>
                        {user.role.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          user.status === 'activo' ? 'bg-green-500 animate-pulse' : 
                          user.status === 'mantenimiento' ? 'bg-yellow-500' : 'bg-gray-500'
                        }`} />
                        <span className="text-white capitalize">{user.status}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{user.lastActive}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">
                        Editar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
