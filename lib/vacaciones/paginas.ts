import { CIUDADES_SALIDA, ESPECIALES, MESES_VAC, NOCHES_VAC, PERFILES, slugNoches } from "@/lib/vacaciones/comun";
import { DESTINOS_VAC } from "@/lib/vacaciones/destinos";
import type { ClaseVariante, Destino, PaginaVacaciones } from "@/lib/vacaciones/tipos";

// Salida por tandas (pedido de gerencia, 6-dic-2026): ~500 páginas nuevas cada 2 semanas para que Google las asimile
// sin otra caída como las de oct/nov. Para FRENAR: poner TANDA_TOPE en la última tanda que debe quedar visible.
export const TAMANO_TANDA = 500;
export const INICIO_TANDAS = "2026-12-06";
export const DIAS_ENTRE_TANDAS = 14;
export const TANDA_TOPE: number | null = null;

type Base = Omit<PaginaVacaciones, "tanda">;

const perfilesDe = (d: Destino) => d.perfiles.map((p) => PERFILES[p]);
const mesesNum = MESES_VAC.map((_, i) => i + 1);
// Solo categorías con al menos 2 hoteles: con uno solo, la página sería la misma que la del hotel.
const estrellasDe = (d: Destino) => ([3, 4, 5] as const).filter((e) => d.hoteles.filter((h) => h.estrellas === e).length >= 2);
const mesSlug = (m: number) => MESES_VAC[m - 1];

// Orden = prioridad de salida: primero lo que más se busca (hotel, mes, duración), al final los cruces finos.
const DIMENSIONES: { clase: ClaseVariante; arma: (d: Destino) => Base[] }[] = [
  { clase: "hotel", arma: (d) => d.hoteles.map((hotel) => ({ destino: d, clase: "hotel", hotel, variante: `hotel-${hotel.slug}` })) },
  { clase: "mes", arma: (d) => mesesNum.map((mes) => ({ destino: d, clase: "mes", mes, variante: `en-${mesSlug(mes)}` })) },
  { clase: "noches", arma: (d) => NOCHES_VAC.map((noches) => ({ destino: d, clase: "noches", noches, variante: slugNoches(noches) })) },
  { clase: "perfil", arma: (d) => perfilesDe(d).map((perfil) => ({ destino: d, clase: "perfil", perfil, variante: perfil.id })) },
  { clase: "especial", arma: (d) => ESPECIALES.map((especial) => ({ destino: d, clase: "especial", especial, mes: especial.mes, variante: especial.slug })) },
  {
    clase: "estrellas",
    arma: (d) => estrellasDe(d).map((estrellas) => ({ destino: d, clase: "estrellas", estrellas, variante: `hotel-${estrellas}-estrellas` })),
  },
  { clase: "ciudad", arma: (d) => CIUDADES_SALIDA.map((ciudad) => ({ destino: d, clase: "ciudad", ciudad, variante: `desde-${ciudad.slug}` })) },
  {
    clase: "mes-perfil",
    arma: (d) => perfilesDe(d).flatMap((perfil) => mesesNum.map((mes) => ({ destino: d, clase: "mes-perfil", perfil, mes, variante: `${perfil.id}-en-${mesSlug(mes)}` }))),
  },
  {
    clase: "mes-noches",
    arma: (d) => NOCHES_VAC.flatMap((noches) => mesesNum.map((mes) => ({ destino: d, clase: "mes-noches", noches, mes, variante: `${slugNoches(noches)}-en-${mesSlug(mes)}` }))),
  },
  {
    clase: "hotel-mes",
    arma: (d) => d.hoteles.flatMap((hotel) => mesesNum.map((mes) => ({ destino: d, clase: "hotel-mes", hotel, mes, variante: `hotel-${hotel.slug}-en-${mesSlug(mes)}` }))),
  },
  {
    clase: "perfil-noches",
    arma: (d) => perfilesDe(d).flatMap((perfil) => NOCHES_VAC.map((noches) => ({ destino: d, clase: "perfil-noches", perfil, noches, variante: `${perfil.id}-${slugNoches(noches)}` }))),
  },
  {
    clase: "hotel-perfil",
    arma: (d) =>
      d.hoteles.flatMap((hotel) =>
        hotel.perfiles.filter((p) => d.perfiles.includes(p)).map((p) => ({ destino: d, clase: "hotel-perfil", hotel, perfil: PERFILES[p], variante: `hotel-${hotel.slug}-${p}` }))
      ),
  },
  {
    clase: "ciudad-mes",
    arma: (d) => CIUDADES_SALIDA.flatMap((ciudad) => mesesNum.map((mes) => ({ destino: d, clase: "ciudad-mes", ciudad, mes, variante: `desde-${ciudad.slug}-en-${mesSlug(mes)}` }))),
  },
  {
    clase: "ciudad-perfil",
    arma: (d) => perfilesDe(d).flatMap((perfil) => CIUDADES_SALIDA.map((ciudad) => ({ destino: d, clase: "ciudad-perfil", ciudad, perfil, variante: `${perfil.id}-desde-${ciudad.slug}` }))),
  },
  {
    clase: "hotel-noches",
    arma: (d) => d.hoteles.flatMap((hotel) => NOCHES_VAC.map((noches) => ({ destino: d, clase: "hotel-noches", hotel, noches, variante: `hotel-${hotel.slug}-${slugNoches(noches)}` }))),
  },
  {
    clase: "ciudad-noches",
    arma: (d) => CIUDADES_SALIDA.flatMap((ciudad) => NOCHES_VAC.map((noches) => ({ destino: d, clase: "ciudad-noches", ciudad, noches, variante: `desde-${ciudad.slug}-${slugNoches(noches)}` }))),
  },
  {
    clase: "especial-perfil",
    arma: (d) => perfilesDe(d).filter((x) => x.id !== "viaje-de-promocion").flatMap((perfil) => ESPECIALES.map((especial) => ({ destino: d, clase: "especial-perfil", perfil, especial, mes: especial.mes, variante: `${perfil.id}-en-${especial.slug}` }))),
  },
  {
    clase: "estrellas-mes",
    arma: (d) => estrellasDe(d).flatMap((estrellas) => mesesNum.map((mes) => ({ destino: d, clase: "estrellas-mes", estrellas, mes, variante: `hotel-${estrellas}-estrellas-en-${mesSlug(mes)}` }))),
  },
  {
    clase: "estrellas-noches",
    arma: (d) => estrellasDe(d).flatMap((estrellas) => NOCHES_VAC.map((noches) => ({ destino: d, clase: "estrellas-noches", estrellas, noches, variante: `hotel-${estrellas}-estrellas-${slugNoches(noches)}` }))),
  },
];

let cache: PaginaVacaciones[] | null = null;
let indice: Map<string, PaginaVacaciones> | null = null;

export const rutaVac = (p: { destino: Destino; variante?: string }) =>
  p.variante ? `/vacaciones/${p.destino.slug}/${p.variante}` : `/vacaciones/${p.destino.slug}`;

export function todasLasPaginasVac(): PaginaVacaciones[] {
  if (cache) return cache;
  const orden: Base[] = DESTINOS_VAC.map((destino) => ({ destino, clase: "hub" as const }));
  for (const dim of DIMENSIONES) {
    for (const d of DESTINOS_VAC) {
      orden.push(...dim.arma(d));
    }
  }
  cache = orden.map((p, i) => ({ ...p, tanda: Math.floor(i / TAMANO_TANDA) + 1 }));
  indice = new Map(cache.map((p) => [rutaVac(p), p]));
  return cache;
}

function hoyLima(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Lima" });
}

export function tandaVigente(hoy = hoyLima()): number {
  const dias = Math.floor((Date.parse(`${hoy}T12:00:00Z`) - Date.parse(`${INICIO_TANDAS}T12:00:00Z`)) / 86_400_000);
  const porFecha = dias < 0 ? 1 : Math.floor(dias / DIAS_ENTRE_TANDAS) + 1;
  return TANDA_TOPE === null ? porFecha : Math.min(porFecha, TANDA_TOPE);
}

export function fechaTandaVigente(): string {
  const ms = Date.parse(`${INICIO_TANDAS}T17:00:00Z`) + (tandaVigente() - 1) * DIAS_ENTRE_TANDAS * 86_400_000;
  return new Date(ms).toISOString();
}

export const estaLiberada = (p: PaginaVacaciones) => p.tanda <= tandaVigente();

export function paginasLiberadas(): PaginaVacaciones[] {
  const tope = tandaVigente();
  return todasLasPaginasVac().filter((p) => p.tanda <= tope);
}

// Solo devuelve páginas ya liberadas: las de tandas futuras responden 404 y no se enlazan.
export function buscarPaginaVac(destino: string, variante?: string): PaginaVacaciones | undefined {
  todasLasPaginasVac();
  const p = indice!.get(variante ? `/vacaciones/${destino}/${variante}` : `/vacaciones/${destino}`);
  return p && estaLiberada(p) ? p : undefined;
}

export function esRutaVacLiberada(ruta: string): boolean {
  if (ruta === "/vacaciones" || ruta === "/vacaciones/todo-incluido") return true;
  todasLasPaginasVac();
  const p = indice!.get(ruta);
  return !!p && estaLiberada(p);
}

// Hermanas liberadas del mismo destino, para los enlaces internos de cada página.
export function variantesDe(d: Destino, clase: ClaseVariante): PaginaVacaciones[] {
  return paginasLiberadas().filter((p) => p.destino.slug === d.slug && p.clase === clase);
}
