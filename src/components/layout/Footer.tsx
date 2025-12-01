export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900/50 border-t border-slate-700 backdrop-blur mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">COSMIC VOYAGER</h3>
            <p className="text-slate-400 text-sm">
              Explora el universo con la Imagen Astronómica del Día de la NASA.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/" className="hover:text-white transition">Inicio</a></li>
              <li><a href="/gallery" className="hover:text-white transition">Galería</a></li>
              <li><a href="/solar-system" className="hover:text-white transition">Sistema Solar</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">APIs</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">NASA API</a></li>
              <li><a href="https://images-api.nasa.gov" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Images API</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © {currentYear} Cosmic Voyager. Todos los derechos reservados.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition text-sm">Privacidad</a>
              <a href="#" className="text-slate-400 hover:text-white transition text-sm">Términos</a>
              <a href="#" className="text-slate-400 hover:text-white transition text-sm">Contacto</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
