import { AEROLINEAS, CIUDADES, DURACIONES, ESPECIALES, MESES, PERFILES, PROMOS } from "@/lib/lima-madrid/datos";
import type { Aerolinea, Ciudad, Duracion, Especial, Mes, PaginaLM, Perfil, Promo } from "@/lib/lima-madrid/tipos";

// Salida por tandas, igual que /vacaciones: ~500 páginas nuevas cada 2 semanas para no repetir las caídas de oct/nov.
// Empieza una semana después que /vacaciones, así Google recibe ~500 páginas nuevas por semana entre las dos secciones.
// Para FRENAR: poner TANDA_TOPE en la última tanda que debe quedar visible.
export const RAIZ_LM = "/lima-madrid";
export const TOTAL_LM = 3000;
export const TAMANO_TANDA_LM = 500;
export const INICIO_TANDAS_LM = "2026-12-16";
export const DIAS_ENTRE_TANDAS_LM = 14;
export const TANDA_TOPE_LM: number | null = null;

export type Partes = { mes?: Mes; aerolinea?: Aerolinea; duracion?: Duracion; perfil?: Perfil; ciudad?: Ciudad; especial?: Especial; promo?: Promo };
type Base = Omit<PaginaLM, "tanda">;

// El slug siempre arma sus partes en el mismo orden: dos combinaciones nunca dan la misma URL.
export function slugLM(x: Partes): string {
  return [
    x.ciudad && `desde-${x.ciudad.slug}`,
    x.perfil?.slug,
    x.duracion?.slug,
    x.promo?.slug,
    x.aerolinea && `con-${x.aerolinea.slug}`,
    x.especial && `en-${x.especial.slug}`,
    x.mes && `en-${x.mes.slug}`,
  ]
    .filter(Boolean)
    .join("-");
}

const armar = (clase: string, x: Partes): Base => ({ clase, variante: slugLM(x), ...x });

// «Salidas próximas» no se cruza con un mes ni una fecha: sería contradictorio.
const PROMOS_FECHA = PROMOS.filter((p) => p.slug !== "salidas-proximas");
// Para los cruces de tres solo van las promociones que más se buscan.
const PROMOS_TOP = PROMOS.filter((p) => ["compra-anticipada", "con-maleta", "vuelo-directo", "con-escala"].includes(p.slug));
const encaja = (a: Aerolinea, p: Promo) => p.directo === undefined || p.directo === a.directo;

const x2 = <A, B>(as: A[], bs: B[], f: (a: A, b: B) => Base | null) => as.flatMap((a) => bs.map((b) => f(a, b))).filter((v): v is Base => !!v);

// Orden = prioridad de salida: primero lo que más se busca, al final los cruces finos.
function enOrden(): Base[] {
  const L: Base[] = [{ clase: "hub" }];
  L.push(
    ...MESES.map((mes) => armar("mes", { mes })),
    ...PROMOS.map((promo) => armar("promo", { promo })),
    ...AEROLINEAS.map((aerolinea) => armar("aerolinea", { aerolinea })),
    ...DURACIONES.map((duracion) => armar("duracion", { duracion })),
    ...PERFILES.map((perfil) => armar("perfil", { perfil })),
    ...CIUDADES.map((ciudad) => armar("ciudad", { ciudad })),
    ...ESPECIALES.map((especial) => armar("especial", { especial })),
    ...x2(MESES, PROMOS_FECHA, (mes, promo) => armar("mes-promo", { mes, promo })),
    ...x2(MESES, AEROLINEAS, (mes, aerolinea) => armar("mes-aerolinea", { mes, aerolinea })),
    ...x2(MESES, PERFILES, (mes, perfil) => armar("mes-perfil", { mes, perfil })),
    ...x2(MESES, DURACIONES, (mes, duracion) => armar("mes-duracion", { mes, duracion })),
    ...x2(MESES, CIUDADES, (mes, ciudad) => armar("mes-ciudad", { mes, ciudad })),
    ...x2(ESPECIALES, PERFILES, (especial, perfil) => armar("especial-perfil", { especial, perfil })),
    ...x2(PERFILES, PROMOS, (perfil, promo) => armar("perfil-promo", { perfil, promo })),
    ...x2(PERFILES, DURACIONES, (perfil, duracion) => armar("perfil-duracion", { perfil, duracion })),
    ...x2(AEROLINEAS, PROMOS, (aerolinea, promo) => (encaja(aerolinea, promo) ? armar("aerolinea-promo", { aerolinea, promo }) : null)),
    ...x2(AEROLINEAS, DURACIONES, (aerolinea, duracion) => armar("aerolinea-duracion", { aerolinea, duracion })),
    ...x2(CIUDADES, PROMOS, (ciudad, promo) => armar("ciudad-promo", { ciudad, promo })),
    ...x2(CIUDADES, AEROLINEAS, (ciudad, aerolinea) => armar("ciudad-aerolinea", { ciudad, aerolinea })),
    ...x2(CIUDADES, PERFILES, (ciudad, perfil) => armar("ciudad-perfil", { ciudad, perfil })),
    ...x2(ESPECIALES, CIUDADES, (especial, ciudad) => armar("especial-ciudad", { especial, ciudad })),
    ...x2(ESPECIALES, AEROLINEAS, (especial, aerolinea) => armar("especial-aerolinea", { especial, aerolinea })),
    ...x2(ESPECIALES, PROMOS_FECHA, (especial, promo) => armar("especial-promo", { especial, promo })),
    ...x2(PERFILES, AEROLINEAS, (perfil, aerolinea) => armar("perfil-aerolinea", { perfil, aerolinea })),
    ...x2(CIUDADES, DURACIONES, (ciudad, duracion) => armar("ciudad-duracion", { ciudad, duracion })),
    ...x2(ESPECIALES, DURACIONES, (especial, duracion) => armar("especial-duracion", { especial, duracion })),
    ...x2(PROMOS, DURACIONES, (promo, duracion) => armar("promo-duracion", { promo, duracion })),
    ...MESES.flatMap((mes) => x2(PERFILES, PROMOS_TOP, (perfil, promo) => armar("mes-perfil-promo", { mes, perfil, promo }))),
    ...MESES.flatMap((mes) => x2(CIUDADES, PROMOS_TOP, (ciudad, promo) => armar("mes-ciudad-promo", { mes, ciudad, promo }))),
    ...MESES.flatMap((mes) => x2(CIUDADES, AEROLINEAS, (ciudad, aerolinea) => armar("mes-ciudad-aerolinea", { mes, ciudad, aerolinea })))
  );
  return L.slice(0, TOTAL_LM);
}

let cache: PaginaLM[] | null = null;
let indice: Map<string, PaginaLM> | null = null;

export const rutaLM = (p: { variante?: string }) => (p.variante ? `${RAIZ_LM}/${p.variante}` : RAIZ_LM);

export function todasLasPaginasLM(): PaginaLM[] {
  if (cache) return cache;
  cache = enOrden().map((p, i) => ({ ...p, tanda: Math.floor(i / TAMANO_TANDA_LM) + 1 }));
  indice = new Map(cache.map((p) => [rutaLM(p), p]));
  return cache;
}

const hoyLima = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Lima" });

export function tandaVigenteLM(hoy = hoyLima()): number {
  const dias = Math.floor((Date.parse(`${hoy}T12:00:00Z`) - Date.parse(`${INICIO_TANDAS_LM}T12:00:00Z`)) / 86_400_000);
  const porFecha = dias < 0 ? 1 : Math.floor(dias / DIAS_ENTRE_TANDAS_LM) + 1;
  return TANDA_TOPE_LM === null ? porFecha : Math.min(porFecha, TANDA_TOPE_LM);
}

export function fechaTandaVigenteLM(): string {
  const ms = Date.parse(`${INICIO_TANDAS_LM}T17:00:00Z`) + (tandaVigenteLM() - 1) * DIAS_ENTRE_TANDAS_LM * 86_400_000;
  return new Date(ms).toISOString();
}

export function paginasLiberadasLM(hoy?: string): PaginaLM[] {
  const tope = tandaVigenteLM(hoy);
  return todasLasPaginasLM().filter((p) => p.tanda <= tope);
}

// Solo devuelve páginas ya liberadas: las de tandas futuras responden 404 y no se enlazan.
export function buscarPaginaLM(variante?: string): PaginaLM | undefined {
  todasLasPaginasLM();
  const p = indice!.get(variante ? `${RAIZ_LM}/${variante}` : RAIZ_LM);
  return p && p.tanda <= tandaVigenteLM() ? p : undefined;
}

export function esRutaLMLiberada(ruta: string): boolean {
  if (ruta === RAIZ_LM) return true;
  todasLasPaginasLM();
  const p = indice!.get(ruta);
  return !!p && p.tanda <= tandaVigenteLM();
}
