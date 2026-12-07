import { buscarPaginaLM, paginasLiberadasLM, rutaLM, slugLM, type Partes } from "@/lib/lima-madrid/paginas";
import { preciosPorMes } from "@/lib/lima-madrid/precios";
import { desdeLM, h1LM } from "@/lib/lima-madrid/textos";
import { CIUDADES } from "@/lib/lima-madrid/datos";
import type { PaginaLM } from "@/lib/lima-madrid/tipos";
import type { MesPrecio, Oferta } from "@/components/lima-madrid/BloquesLM";

const partesDe = (p: PaginaLM): Partes => ({ mes: p.mes, aerolinea: p.aerolinea, duracion: p.duracion, perfil: p.perfil, ciudad: p.ciudad, especial: p.especial, promo: p.promo });

// Ruta de una combinación solo si ya está publicada (las tandas futuras no se enlazan).
function rutaSiExiste(x: Partes): string | undefined {
  const v = slugLM(x);
  const p = buscarPaginaLM(v || undefined);
  return p ? rutaLM(p) : undefined;
}

// Cada mes enlaza a la misma oferta en ese mes; si no existe, a la página del mes sola.
export function mesesDe(p: PaginaLM): MesPrecio[] {
  const base = partesDe(p);
  const mesPagina = p.mes?.n ?? (p.especial ? p.especial.mes : undefined);
  return preciosPorMes(p).map(({ mes, precio }) => ({
    nombre: mes.nombre,
    precio,
    temporada: mes.temporada,
    actual: mes.n === mesPagina,
    href: rutaSiExiste({ ...base, especial: undefined, mes }) ?? rutaSiExiste({ mes }),
  }));
}

const comparte = (a: PaginaLM, b: PaginaLM) =>
  (["mes", "aerolinea", "duracion", "perfil", "ciudad", "especial", "promo"] as const).filter((k) => a[k] && a[k] === b[k]).length;

// Tres ofertas cercanas y distintas entre sí: comparten algo con esta página pero cambian la promoción o la fecha.
export function ofertasDe(p: PaginaLM): Oferta[] {
  if (!p.variante) return paginasLiberadasLM().filter((x) => x.clase === "promo").slice(0, 3).map(oferta);
  const candidatas = paginasLiberadasLM()
    .filter((x) => x !== p && x.variante && comparte(p, x) >= 1 && x.clase.split("-").length <= Math.max(2, p.clase.split("-").length))
    .sort((a, b) => comparte(p, b) - comparte(p, a));
  const elegidas: PaginaLM[] = [];
  for (const x of candidatas) {
    if (elegidas.length === 3) break;
    if (elegidas.some((e) => e.clase === x.clase)) continue;
    elegidas.push(x);
  }
  // Si hay pocas cercanas publicadas, se completa con las promociones principales.
  for (const x of paginasLiberadasLM()) {
    if (elegidas.length === 3) break;
    if (x !== p && (x.clase === "promo" || x.clase === "mes") && !elegidas.includes(x) && !elegidas.some((e) => e.clase === x.clase && e.promo === x.promo && e.mes === x.mes)) {
      if (x.clase === "mes" && elegidas.some((e) => e.clase === "mes")) continue;
      elegidas.push(x);
    }
  }
  return elegidas.map(oferta);
}

// Tres ofertas para las páginas de /espana: si la página es de una provincia, primero la salida desde ahí.
export function ofertasParaEspana(slugLanding: string): Oferta[] {
  const ciudad = CIUDADES.find((c) => slugLanding.split("-").includes(c.slug));
  // La de provincia va en compra anticipada para que el sello explique por qué es más barata que el precio general.
  const variantes = [ciudad ? `${slugLM({ ciudad })}-compra-anticipada` : "", ciudad ? slugLM({ ciudad }) : "", ciudad ? "" : "compra-anticipada", "en-abril", "con-maleta"];
  return variantes
    .map((v) => (v ? buscarPaginaLM(v) : undefined))
    .filter((x): x is PaginaLM => Boolean(x))
    .filter((x, i, todas) => !(x.clase === "ciudad" && todas.some((y) => y.ciudad === x.ciudad && y !== x)))
    .slice(0, 3)
    .map(oferta);
}

function oferta(x: PaginaLM): Oferta {
  return {
    href: rutaLM(x),
    titulo: h1LM(x).replace("Pasajes ", ""),
    sello: x.promo?.sello ?? x.especial?.nombre ?? (x.mes ? `Viaja en ${x.mes.nombre}` : x.aerolinea?.nombre ?? x.perfil?.nombre ?? "Oferta"),
    precio: desdeLM(x),
  };
}

// Enlaces al pie: las páginas de una sola parte, para que Google llegue a todas sin distraer al cliente.
export function gruposDe(p: PaginaLM): { titulo: string; enlaces: { href: string; texto: string }[] }[] {
  const solas = paginasLiberadasLM().filter((x) => x !== p);
  const de = (clase: string, texto: (x: PaginaLM) => string) => solas.filter((x) => x.clase === clase).map((x) => ({ href: rutaLM(x), texto: texto(x) }));
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const grupos = [
    { titulo: "Por mes de viaje", enlaces: de("mes", (x) => cap(x.mes!.nombre)) },
    { titulo: "Promociones", enlaces: de("promo", (x) => x.promo!.nombre) },
    { titulo: "Por aerolínea", enlaces: de("aerolinea", (x) => x.aerolinea!.nombre) },
    { titulo: "Por tipo de viaje", enlaces: de("perfil", (x) => x.perfil!.nombre) },
    { titulo: "Por duración", enlaces: de("duracion", (x) => x.duracion!.nombre) },
    { titulo: "Saliendo de provincia", enlaces: de("ciudad", (x) => `Desde ${x.ciudad!.nombre}`) },
    { titulo: "Fechas especiales", enlaces: de("especial", (x) => x.especial!.nombre) },
  ];
  // Desde una página fina, sus cruces más cercanos.
  if (p.variante) {
    const cercanas = solas
      .filter((x) => x.variante && x.clase.includes("-") && comparte(p, x) >= Math.min(2, p.clase.split("-").length))
      .slice(0, 12)
      .map((x) => ({ href: rutaLM(x), texto: h1LM(x).replace("Pasajes ", "") }));
    grupos.push({ titulo: "También te puede interesar", enlaces: cercanas });
  }
  return grupos;
}


// Portada: las páginas de una sola parte, como tarjetas con precio.
export function vitrinaDe(): { titulo: string; ofertas: Oferta[] }[] {
  const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  // En la vitrina basta el nombre corto: el título de la sección ya dice «Lima–Madrid ida y vuelta».
  const corto = (x: PaginaLM) =>
    x.mes ? cap(x.mes.nombre) : x.promo?.nombre ?? x.aerolinea?.nombre ?? x.especial?.nombre ?? x.perfil?.nombre ?? x.duracion?.nombre ?? `Desde ${x.ciudad!.nombre}`;
  const de = (clase: string) =>
    paginasLiberadasLM()
      .filter((x) => x.clase === clase)
      .map((x) => ({ ...oferta(x), titulo: corto(x), sello: x.ciudad ? "Vía Lima" : x.aerolinea ? (x.aerolinea.directo ? "Directo" : "Con escala") : "Ida y vuelta" }));
  return [
    { titulo: "Promociones Lima–Madrid", ofertas: de("promo") },
    { titulo: "Pasajes Lima–Madrid por mes", ofertas: de("mes") },
    { titulo: "Por aerolínea", ofertas: de("aerolinea") },
    { titulo: "Fechas especiales", ofertas: de("especial") },
    { titulo: "Según tu viaje", ofertas: [...de("perfil"), ...de("duracion")] },
    { titulo: "Saliendo de provincia", ofertas: de("ciudad") },
  ];
}
