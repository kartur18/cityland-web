import type { PaginaLM, TemaFoto } from "@/lib/lima-madrid/tipos";
import { temaFotoLM } from "@/lib/lima-madrid/textos";

export interface FotoLM {
  src: string;
  alt: string;
}

const u = (id: string) => `https://images.unsplash.com/${id}?w=1600&q=80`;
const f = (id: string, alt: string): FotoLM => ({ src: u(id), alt });

// Fotos libres de Unsplash revisadas a ojo el 6-dic-2026: cada una muestra lo que dice. Solo horizontales.
const GRAN_VIA = f("photo-1725112675082-5fc786ea4269", "Gran Vía de Madrid y el edificio Metrópolis");
const GRAN_VIA_TARDE = f("photo-1539037116277-4db20889f2d4", "Gran Vía y edificio Metrópolis al atardecer");
const ALCALA = f("photo-1567848732374-5769072097a7", "Puerta de Alcalá con jardines en flor");
const ALCALA_2 = f("photo-1714385126094-fc4d2f902e48", "Puerta de Alcalá, Madrid");
const CIBELES = f("photo-1771658340868-af8f307d5b0e", "Palacio y fuente de Cibeles");
const CIBELES_2 = f("photo-1557998751-7e1d753f6676", "Fuente de Cibeles con el Metrópolis al fondo");
const PLAZA_MAYOR = f("photo-1598959739301-c185b037e206", "Plaza Mayor de Madrid");
const PLAZA_MAYOR_2 = f("photo-1720344083161-52d34dc47642", "Vista de la Plaza Mayor de Madrid");
const PALACIO = f("photo-1598470354548-901654a0c52b", "Palacio Real de Madrid");
const PALACIO_2 = f("photo-1737718003162-d1b4f5d578e7", "Palacio Real desde los Jardines de Sabatini");
const SOL = f("photo-1750218192384-66dc36ac5903", "Real Casa de Correos, Puerta del Sol");
const DEBOD = f("photo-1626132343481-4b902bb5f4b1", "Templo de Debod reflejado en su estanque");
const RETIRO = f("photo-1678617874212-01683c848a6f", "Botes en el estanque del Retiro");
const RETIRO_2 = f("photo-1771658340906-4d5486851d9b", "Estanque del Retiro y monumento a Alfonso XII");
const TORRES = f("photo-1738181223124-5033e27cfab8", "Las Cuatro Torres, zona de negocios de Madrid");
const SKYLINE = f("photo-1664457187676-af613a1fc511", "Panorámica de Madrid con las Cuatro Torres");
const SAN_MIGUEL = f("photo-1664695407561-72d0d171e44e", "Mercado de San Miguel, Madrid");
const GENTE_PLAZA = f("photo-1604506341132-5b3f43009c3e", "Gente paseando por la Plaza Mayor al atardecer");
const TERRAZAS = f("photo-1677498746425-c2d5090d60a5", "Terrazas en la Plaza Mayor de Madrid");
const GRAN_VIA_SOL = f("photo-1644742488297-e401440168bb", "Gente caminando por la Gran Vía en un día de sol");

export const FOTOS_LM: Record<TemaFoto, FotoLM[]> = {
  iconos: [GRAN_VIA, ALCALA, CIBELES, PLAZA_MAYOR, PALACIO, DEBOD, SOL, GRAN_VIA_TARDE, ALCALA_2, CIBELES_2, PLAZA_MAYOR_2, PALACIO_2, SAN_MIGUEL],
  vuelo: [
    f("photo-1593182440709-4b7b56482c55", "Ala de avión sobre las nubes al atardecer"),
    f("photo-1620214411855-be5e628f8336", "Terminal 4 del aeropuerto Madrid-Barajas"),
    f("photo-1647363377737-8d0ad7c2f494", "Ala de avión sobre nubes y cielo azul"),
    f("photo-1643908138912-1c5869d0dd54", "Techo ondulado de la T4 de Barajas"),
    f("photo-1503365194569-df4e1d04cec1", "Pasajeros con maletas en el aeropuerto"),
  ],
  navidad: [
    f("photo-1701982173038-5a5f4b12450d", "Árbol de Navidad en la Puerta del Sol de noche"),
    f("photo-1606219778424-1bfea1c9b2a5", "Puerta del Sol con el árbol de Navidad"),
  ],
  verano: [
    f("photo-1631755625995-983e78309a70", "Terrazas en la Plaza Mayor en un día de sol"),
    RETIRO,
    GRAN_VIA_SOL,
    f("photo-1630166747431-605dac6b76f4", "Terrazas junto a un arco de la Plaza Mayor"),
    RETIRO_2,
    TERRAZAS,
  ],
  "semana-santa": [
    f("photo-1745073085976-a3e8855ac6bf", "Procesión de Semana Santa en España"),
    f("photo-1745073085288-35743b568e75", "Paso de Semana Santa en una calle de España"),
  ],
  escapadas: [
    f("photo-1763084753058-d5ae89e3d97f", "Toledo con la catedral y el Alcázar"),
    f("photo-1698223632628-fb28ccb63280", "Acueducto de Segovia"),
    f("photo-1670691377549-155175463898", "Puente de Alcántara y Alcázar de Toledo"),
    f("photo-1569676766375-098f51c23761", "Acueducto de Segovia desde lo alto"),
    f("photo-1468412526475-8cc70299f66f", "Toledo, escapada de un día desde Madrid"),
  ],
  estudiantes: [GRAN_VIA_SOL, SOL, SAN_MIGUEL, GRAN_VIA],
  familia: [RETIRO, GENTE_PLAZA, RETIRO_2, TERRAZAS, PALACIO],
  pareja: [DEBOD, GENTE_PLAZA, RETIRO, PLAZA_MAYOR_2, PALACIO_2],
  negocios: [TORRES, SKYLINE, GRAN_VIA_TARDE],
};

// Las páginas hermanas no repiten portada: la foto depende del slug.
export function fotoLM(p: PaginaLM, desfase = 0): FotoLM {
  const lista = FOTOS_LM[temaFotoLM(p)];
  const h = [...(p.variante ?? "")].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return lista[(h + desfase) % lista.length];
}
