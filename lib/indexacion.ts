import type { Metadata } from "next";
import { ofertaRedirigida } from "@/lib/ofertas-redirigidas";
import { VARIANTE_A_PRINCIPAL } from "@/lib/variantes-ofertas";
import { VARIANTE_A_PRINCIPAL_DIC_2026 } from "@/lib/variantes-ofertas-dic-2026";
import { esRutaVacLiberada } from "@/lib/vacaciones/paginas";
import { esRutaLMLiberada } from "@/lib/lima-madrid/paginas";

// Todas las landings públicas son indexables; quedan fuera las rutas privadas (/admin, /api), las ofertas que
// redirigen en next.config.ts, las tandas futuras que aún devuelven 404 y las variantes de una oferta que ya tiene
// su página principal (competían entre sí en Google por la misma búsqueda).
export function esIndexable(ruta: string): boolean {
  if (ruta.startsWith("/admin") || ruta.startsWith("/api")) return false;
  if (VARIANTE_A_PRINCIPAL.has(ruta) || VARIANTE_A_PRINCIPAL_DIC_2026.has(ruta)) return false;
  if (ruta.startsWith("/ofertas/") && ofertaRedirigida(ruta.slice("/ofertas/".length))) return false;
  if (ruta.startsWith("/vacaciones/") && !esRutaVacLiberada(ruta)) return false;
  if (ruta.startsWith("/lima-madrid/") && !esRutaLMLiberada(ruta)) return false;
  return true;
}

// Mismo valor que el layout: si una página declara `robots`, reemplaza al del layout completo.
export const ROBOTS_INDEXABLE: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export function robotsSegunRuta(ruta: string): Metadata["robots"] {
  return esIndexable(ruta) ? ROBOTS_INDEXABLE : { index: false, follow: true };
}
