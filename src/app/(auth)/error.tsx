"use client";

export default function AuthError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-4xl font-bold text-red-500">Error</h1>
        <p className="text-slate-300">{error.message || "Algo salió mal en autenticación"}</p>
        <button onClick={reset} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition">
          Reintentar
        </button>
      </div>
    </div>
  );
}
