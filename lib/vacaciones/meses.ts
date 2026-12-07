import type { MesPrecio } from "@/components/lima-madrid/BloquesLM";
import { desdeDestino, precioHotel } from "@/lib/vacaciones/precios";
import { paginasLiberadas, rutaVac } from "@/lib/vacaciones/paginas";
import { hotelesDe, nochesDe, nombreMes } from "@/lib/vacaciones/textos";
import type { PaginaVacaciones } from "@/lib/vacaciones/tipos";

// Precio desde por mes con las mismas condiciones de la página (hoteles, noches y ciudad de salida).
export function mesesVac(p: PaginaVacaciones): MesPrecio[] {
  const d = p.destino;
  const paginasMes = paginasLiberadas().filter((x) => x.destino === d && x.clase === "mes");
  return d.meses.map((m, i) => {
    const c = { noches: nochesDe(p), mes: i + 1, ciudad: p.ciudad };
    const pagina = paginasMes.find((x) => x.mes === i + 1);
    return {
      nombre: nombreMes(i + 1),
      precio: p.hotel ? precioHotel(p.hotel, d, c) : desdeDestino(d, c, hotelesDe(p)),
      temporada: m.temporada,
      actual: p.mes === i + 1 && !p.especial,
      href: pagina && pagina !== p ? rutaVac(pagina) : undefined,
    };
  });
}
