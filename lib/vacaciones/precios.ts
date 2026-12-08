import type { Ciudad, Destino, Estrellas, Hotel, Temporada } from "@/lib/vacaciones/tipos";

// Recargo por temporada sobre la tarifa de temporada baja (vuelo + hotel suben juntos).
export const FACTOR: Record<Temporada, number> = { baja: 1, media: 1.1, alta: 1.22 };

// Cifra «de vitrina»: termina en 9 y nunca baja de lo calculado en más de $10.
export const redondear = (n: number) => Math.max(9, Math.round(n / 10) * 10 - 1);

export interface Consulta {
  noches?: number;
  mes?: number;
  temporada?: Temporada;
  ciudad?: Ciudad;
}

export function precioHotel(h: Hotel, d: Destino, c: Consulta = {}): number {
  const noches = c.noches ?? 4;
  const temporada = c.temporada ?? (c.mes ? d.meses[c.mes - 1].temporada : "baja");
  const base = h.precio4n + (noches - 4) * h.noche;
  return redondear(base * FACTOR[temporada] + (c.ciudad?.recargo ?? 0));
}

// Sin mes, el «desde» es el más bajo del año: el hotel más barato en su mejor mes.
export function desdeDestino(d: Destino, c: Consulta = {}, hoteles: Hotel[] = d.hoteles): number {
  const lista = hoteles.length ? hoteles : d.hoteles;
  return Math.min(...lista.map((h) => precioHotel(h, d, c)));
}

export function desdePorEstrellas(d: Destino, e: Estrellas, c: Consulta = {}): number | undefined {
  const lista = d.hoteles.filter((h) => h.estrellas === e);
  return lista.length ? desdeDestino(d, c, lista) : undefined;
}

