import { MESES_VAC, textoNoches } from "@/lib/vacaciones/comun";
import { desdeDestino, precioHotel } from "@/lib/vacaciones/precios";
import { formatoUSD } from "@/lib/formato-precio";
import type { Destino, Hotel, PaginaVacaciones, Temporada } from "@/lib/vacaciones/tipos";

const mayus = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const nombreMes = (m: number) => MESES_VAC[m - 1];

// «Punta Cana todo incluido» en las playas del hub; el resto lleva solo su nombre.
export const nombreProducto = (d: Destino) => (d.grupo === "todo-incluido" ? `${d.nombre} todo incluido` : d.nombre);

export function nochesDe(p: PaginaVacaciones): number {
  return p.noches ?? p.especial?.nochesSugeridas ?? 4;
}

export function temporadaDe(p: PaginaVacaciones): Temporada | undefined {
  return p.especial?.temporada ?? (p.mes ? p.destino.meses[p.mes - 1].temporada : undefined);
}

// Hoteles que se muestran: el elegido primero; si hay perfil, los que encajan con él.
export function hotelesDe(p: PaginaVacaciones): Hotel[] {
  const d = p.destino;
  if (p.hotel) return [p.hotel, ...d.hoteles.filter((h) => h !== p.hotel && h.estrellas === p.hotel!.estrellas)].slice(0, 4);
  if (p.estrellas) return d.hoteles.filter((h) => h.estrellas === p.estrellas);
  const lista = p.perfil ? d.hoteles.filter((h) => h.perfiles.includes(p.perfil!.id)) : d.hoteles;
  return (lista.length >= 2 ? lista : d.hoteles).slice(0, 6);
}

export function desdePagina(p: PaginaVacaciones): number {
  const c = { noches: nochesDe(p), mes: p.mes, temporada: p.especial?.temporada, ciudad: p.ciudad };
  return p.hotel ? precioHotel(p.hotel, p.destino, c) : desdeDestino(p.destino, c, hotelesDe(p));
}

// «Sunscape Coco Punta Cana» ya dice el destino; «Oasis Palm» necesita «, Cancún».
const conDestino = (hotel: string, destino: string) => (hotel.includes(destino) ? hotel : `${hotel}, ${destino}`);

// H1: corto y con la búsqueda exacta.
export function h1De(p: PaginaVacaciones): string {
  const d = p.destino;
  const nom = nombreProducto(d);
  const mes = p.mes && !p.especial ? ` en ${nombreMes(p.mes)}` : "";
  const desde = p.ciudad ? ` saliendo de ${p.ciudad.nombre}` : "";
  const noches = p.noches ? ` ${textoNoches(p.noches).replace(" / ", " y ")}` : "";
  switch (p.clase) {
    case "hub":
      return d.grupo === "todo-incluido" ? `Paquetes ${nom}` : `Paquetes a ${d.nombre}`;
    case "hotel":
    case "hotel-mes":
    case "hotel-noches":
      return `${conDestino(p.hotel!.nombre, d.nombre)}${noches}${mes}`;
    case "hotel-perfil":
      return `${conDestino(p.hotel!.nombre, d.nombre)} ${p.perfil!.sufijo}`;
    case "estrellas":
    case "estrellas-mes":
    case "estrellas-noches":
      return `${nom} con hotel ${p.estrellas} estrellas${noches}${mes}`;
    case "especial-perfil":
      return `${p.perfil!.frase(nom)} en ${p.especial!.nombre}`;
    case "especial":
      return `${nom} en ${p.especial!.nombre}`;
    case "perfil":
    case "mes-perfil":
    case "perfil-noches":
    case "ciudad-perfil":
      return `${p.perfil!.frase(nom)}${noches}${mes}${desde}`;
    default:
      return `Paquete a ${nom}${noches}${mes}${desde}`;
  }
}

// Título SEO (≤ 60): búsqueda + precio desde + marca si entra.
export function tituloDe(p: PaginaVacaciones): string {
  const precio = ` desde ${formatoUSD(desdePagina(p))}`;
  let h = h1De(p);
  if (h.length + precio.length > 62) h = h.replace(" todo incluido", "");
  if (h.length + precio.length > 62) h = h.replace(/^Paquetes? a /, "");
  // Hoteles de nombre largo: el destino ya va en el H1 y la descripción; el precio no se debe cortar.
  if (h.length + precio.length > 62) h = h.replace(`, ${p.destino.nombre}`, "");
  if (h.length + precio.length > 62) h = h.replace(/ \d+ días y (\d+ noches)/, " $1");
  // «con vuelo» separa estas páginas de los paquetes solo en destino y es como busca la gente.
  const base = h + (h.length + precio.length + 10 <= 60 ? " con vuelo" : "") + precio;
  return base.length <= 44 ? `${base} | Cityland Travel` : base;
}

export function descripcionDe(p: PaginaVacaciones): string {
  const d = p.destino;
  const n = nochesDe(p);
  const vuelo = p.ciudad ? `vuelo desde ${p.ciudad.nombre} (conexión en Lima)` : "vuelo desde Lima";
  const incluye = d.hoteles.some((h) => h.todoIncluido) ? `${vuelo}, hotel, traslados` : `${vuelo}, hotel con desayuno, traslados`;
  // El precio va adelante: Google corta cerca de 155 caracteres y no debe perderse.
  const base = `${mayus(h1De(p))}: desde ${formatoUSD(desdePagina(p))} por persona, ${textoNoches(n)} con ${incluye}`;
  const hotel = d.hoteles.some((h) => h.todoIncluido) ? "hotel" : "hotel con desayuno";
  const corto = `${mayus(h1De(p))}: desde ${formatoUSD(desdePagina(p))} por persona, ${textoNoches(n)} con vuelo, ${hotel} y traslados.`;
  const opciones = [`${base} y asistencia. Cotiza por WhatsApp.`, `${base.replace(/, traslados$/, " y traslados")}. Cotiza por WhatsApp.`, `${corto} Cotiza por WhatsApp.`, corto];
  return opciones.find((x) => x.length <= 158) ?? opciones[opciones.length - 1];
}

// Entrada de 1-2 frases, armada con lo que de verdad cambia en cada página.
export function introDe(p: PaginaVacaciones): string {
  const d = p.destino;
  const partes: string[] = [];
  if (p.hotel) partes.push(`${p.hotel.nombre} (${p.hotel.estrellas}★, ${p.hotel.zona}): ${p.hotel.nota}.`);
  if (p.especial) partes.push(`Viaja ${p.especial.fechas}. ${p.especial.consejo}`);
  else if (p.mes) {
    const m = d.meses[p.mes - 1];
    partes.push(`En ${nombreMes(p.mes)}, ${d.nombre} tiene ${m.temp}. ${m.nota}`);
  }
  if (p.perfil) partes.push(p.perfil.consejo);
  if (p.ciudad) partes.push(`Sales de ${p.ciudad.nombre}, conectas en Lima el mismo día y sigues a ${d.nombre}; el tramo nacional ya va en el precio.`);
  if (!partes.length) partes.push(d.resumen);
  return partes[0];
}

export function preguntasDe(p: PaginaVacaciones): { q: string; a: string }[] {
  const d = p.destino;
  const n = nochesDe(p);
  const desde = formatoUSD(desdePagina(p));
  const lista = [
    {
      q: `¿Cuánto cuesta un paquete a ${d.nombre}${p.mes ? ` en ${nombreMes(p.mes)}` : ""}?`,
      a: `Desde ${desde} por persona en habitación doble, ${textoNoches(n)} con vuelo${p.ciudad ? ` desde ${p.ciudad.nombre}` : " desde Lima"}. El precio final depende de la fecha, el hotel y la tarifa aérea del día; te lo confirmamos antes de que pagues.`,
    },
    { q: `¿Qué incluye el paquete?`, a: `${d.incluye.join(", ")}. No incluye: ${d.noIncluye.join(", ").toLowerCase()}.` },
    { q: `¿Qué necesito para viajar a ${d.nombre} desde el Perú?`, a: d.requisitos.join(" ") },
    { q: `¿Cuántas horas de vuelo son?`, a: `${d.vuelo.horas}, ${d.vuelo.ruta}. Vuelan ${d.vuelo.aerolineas.join(", ")}.` },
    { q: "¿Cómo separo mi viaje?", a: "Cotizas por WhatsApp, eliges hotel y fechas, y separas con un adelanto. El saldo lo pagas antes del viaje; te damos todo por escrito." },
  ];
  return lista;
}
