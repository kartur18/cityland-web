"use client";

import { useState, type ReactNode } from "react";

const INICIAL = 12;

// Muestra las primeras tarjetas y deja el resto en el HTML (oculto) para no perder enlaces ni alargar la página.
export default function GrillaProgresiva({ children, total, etiqueta = "resultados" }: { children: ReactNode; total: number; etiqueta?: string }) {
  const [abierta, setAbierta] = useState(false);
  const recorta = total > INICIAL && !abierta;
  return (
    <div>
      <ul className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 ${recorta ? "[&>li:nth-child(n+13)]:hidden" : ""}`}>{children}</ul>
      {recorta && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setAbierta(true)}
            className="min-h-11 rounded-full border-2 border-slate-300 bg-white px-6 text-sm font-extrabold text-slate-800 hover:border-slate-500"
          >
            Ver los {total - INICIAL} {etiqueta} restantes
          </button>
        </div>
      )}
    </div>
  );
}
