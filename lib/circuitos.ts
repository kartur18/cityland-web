import DATOS from "@/lib/circuitos-datos.json";
import BLOQUEOS from "@/lib/salidas-datos.json";

// Circuitos de nuestro mayorista (programas reales con salidas confirmadas), copiados de su vitrina para agencias el
// 27-oct-2026. El precio público es el «desde» del mayorista más nuestro fee; cada programa sale de la web solo
// cuando vence su última salida. Para actualizar: volver a correr el generador (ver memoria del proyecto).

export type TipoCircuito = "vuelo" | "terrestre" | "crucero";

export interface Circuito {
  mt: string;
  slug: string;
  nombre: string;
  dias: number;
  noches: number;
  region: string;
  tipo: TipoCircuito;
  origen: string;
  desde: number;
  paises: string[];
  ciudades: string[];
  aerolineas: string[];
  salidas: string;
  vigencia: string;
  incluye: string[];
  noIncluye: string[];
  hoteles: string[][];
  // Vuelo desde Lima que sumamos a un programa que el mayorista vende solo terrestre (0 si ya lo traía).
  vueloSumado?: number;
}

// Gerencia vende paquetes completos (7-dic-2026): a los programas solo terrestres o solo crucero se les suma el vuelo
// ida y vuelta desde Lima con la tarifa media de mercado de su región; la asesora confirma la tarifa del día.
export const VUELO_POR_REGION: Record<string, number> = {
  europa: 1199,
  "medio-oriente": 1499,
  asia: 1899,
  marruecos: 1499,
  "estados-unidos-canada": 799,
  mexico: 549,
  centroamerica: 449,
  caribe: 599,
  sudamerica: 499,
  cruceros: 799,
};
const VUELO_INCLUIDO = "Vuelo ida y vuelta desde Lima";
const VUELO_INTERNO = "Vuelos internos del recorrido, si el programa los tiene (te los cotizamos)";

// El terrestre pasa a «con vuelo desde Lima»: precio con vuelo y el «no incluye» sin el boleto internacional.
function conVueloDesdeLima(c: Circuito): Circuito {
  if (c.tipo === "vuelo") return c;
  const v = VUELO_POR_REGION[c.region] ?? 1199;
  const noIncluye: string[] = [];
  for (const n of c.noIncluye) {
    if (!/(boleto|tiquete|vuelo|billete)s?[^.]{0,20}(a[ée]reo|internacional|nacional|dom[ée]stico)/i.test(n)) noIncluye.push(n);
    else if (/dom[ée]stic|nacional|regional/i.test(n) && !noIncluye.includes(VUELO_INTERNO)) noIncluye.push(VUELO_INTERNO);
  }
  const slug = c.slug.replace(/-solo-terrestre$/, "");
  return { ...c, slug, tipo: "vuelo", origen: "Lima", desde: c.desde + v, vueloSumado: v, incluye: [VUELO_INCLUIDO, ...c.incluye], noIncluye };
}

export const REGIONES_CIRCUITOS: { id: string; nombre: string }[] = [
  { id: "europa", nombre: "Europa" },
  { id: "medio-oriente", nombre: "Turquía, Egipto, Jordania y Dubái" },
  { id: "asia", nombre: "Asia: Japón, China, India y Tailandia" },
  { id: "marruecos", nombre: "Marruecos" },
  { id: "estados-unidos-canada", nombre: "Estados Unidos y Canadá" },
  { id: "mexico", nombre: "México" },
  { id: "centroamerica", nombre: "Centroamérica: Costa Rica y Panamá" },
  { id: "caribe", nombre: "Caribe" },
  { id: "sudamerica", nombre: "Sudamérica: Brasil, Colombia y Argentina" },
  { id: "cruceros", nombre: "Cruceros" },
];

// Fee de Cityland sobre el precio del mayorista: US$150 parejo (decisión de Carlos, 27-oct-2026).
export function precioCityland(c: Pick<Circuito, "desde">): number {
  return c.desde + 150;
}

function hoyLima(): string {
  return new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
}

// Si el programa tiene salidas con cupo (bloqueos), su «desde» es la más barata de las que quedan: el precio del
// catálogo a veces es viejo (Punta Cana decía 899 y sus salidas reales cuestan 1,249).
function minimoPorPrograma(hoy: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const s of BLOQUEOS as { mt: string; fecha: string; precio: number }[]) {
    if (s.fecha >= hoy) m.set(s.mt, Math.min(m.get(s.mt) ?? Infinity, s.precio));
  }
  return m;
}

let cache: { dia: string; lista: Circuito[] } | null = null;

export function circuitosVigentes(): Circuito[] {
  const hoy = hoyLima();
  if (cache?.dia === hoy) return cache.lista;
  const minimos = minimoPorPrograma(hoy);
  const base = (DATOS as Circuito[])
    .filter((c) => !c.vigencia || c.vigencia >= hoy)
    .map((c) => conVueloDesdeLima(minimos.has(c.mt) ? { ...c, desde: minimos.get(c.mt)! } : c));
  // Si el mayorista ya vende el mismo programa con vuelo, el terrestre convertido sobra (mismo slug al quitar el sufijo).
  const conVueloPropio = new Set(base.filter((c) => !c.vueloSumado).map((c) => c.slug));
  const lista = base.filter((c) => !c.vueloSumado || !conVueloPropio.has(c.slug));
  cache = { dia: hoy, lista };
  return lista;
}

export function buscarCircuito(slug: string): Circuito | undefined {
  return circuitosVigentes().find((c) => c.slug === slug);
}

export function todosLosSlugsCircuitos(): string[] {
  return [...new Set((DATOS as Circuito[]).map((c) => c.slug.replace(/-solo-terrestre$/, "")))];
}

export function textoTipo(c: Circuito): string {
  if (c.tipo === "vuelo") return `Incluye vuelo desde ${c.origen}`;
  if (c.tipo === "crucero") return "Solo crucero (sin vuelo)";
  return "Solo terrestre (sin vuelo)";
}

export function relacionados(c: Circuito, n = 4): Circuito[] {
  return circuitosVigentes()
    .filter((x) => x.region === c.region && x.slug !== c.slug)
    .sort((a, b) => Math.abs(a.desde - c.desde) - Math.abs(b.desde - c.desde))
    .slice(0, n);
}
