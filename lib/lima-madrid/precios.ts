import { MESES } from "@/lib/lima-madrid/datos";
import type { Mes, PaginaLM } from "@/lib/lima-madrid/tipos";

// Cuándo se calibraron los precios con las aerolíneas y hasta cuándo se anuncian (Google pide la vigencia de la oferta).
export const PRECIOS_REVISADOS = "diciembre de 2026";
export const VIGENCIA_PRECIOS = "2027-06-30";

// Cifra «de vitrina»: termina en 9.
export const redondearLM = (n: number) => Math.max(9, Math.round(n / 10) * 10 - 1);

export const mesDe = (p: Pick<PaginaLM, "mes" | "especial">): Mes | undefined => p.mes ?? (p.especial ? MESES[p.especial.mes - 1] : undefined);

// Sin mes, el «desde» es la tarifa más baja del año; cada parte de la página suma lo suyo (aerolínea, maleta, provincia…).
export function precioLM(p: Omit<PaginaLM, "tanda" | "clase" | "variante">): number {
  const mes = mesDe(p);
  const base = mes ? mes.desde : Math.min(...MESES.map((m) => m.desde));
  const extras = (p.especial?.extra ?? 0) + (p.aerolinea?.extra ?? 0) + (p.duracion?.extra ?? 0) + (p.promo?.extra ?? 0) + (p.ciudad?.recargo ?? 0);
  return redondearLM(base + extras);
}

// Precio de cada mes con las mismas condiciones de la página (para la franja de meses).
export function preciosPorMes(p: PaginaLM): { mes: Mes; precio: number }[] {
  return MESES.map((mes) => ({ mes, precio: precioLM({ ...p, mes, especial: undefined }) }));
}
