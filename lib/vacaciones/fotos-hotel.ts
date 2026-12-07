import { buscarHotel, fotoHotel } from "@/lib/hoteles-turbo";
import type { Destino, Foto, Hotel } from "@/lib/vacaciones/tipos";

// Hoteles de vacaciones que el proveedor también tiene, revisados a mano (mismo hotel y mismo destino).
// Clave: «destino/hotel» de vacaciones; valor: slug del hotel en el proveedor.
const FICHA_PROVEEDOR: Record<string, string> = {
  "punta-cana/catalonia-bavaro": "catalonia-bavaro-beach",
  "punta-cana/bahia-principe-explore": "bahia-principe-explore-punta-cana-all-inclusive",
  "punta-cana/grand-palladium": "grand-palladium-punta-cana-resort-y-spa-all-inclusive",
  "punta-cana/iberostar-selection-coral": "iberostar-selection-coral-bavaro-all-inclusive",
  "cartagena/capilla-del-mar": "hotel-capilla-del-mar",
  "cartagena/cartagena-plaza": "hotel-cartagena-plaza",
  "cartagena/almirante": "almirante-cartagena",
  "cartagena/las-americas": "las-americas-casa-de-playa",
  "cartagena/estelar-manzanillo": "estelar-playa-manzanillo-all-inclusive",
  "aruba/tryp-brickell-bay": "tryp-by-wyndham-aruba-adults-only-hotel",
  "aruba/the-mill": "the-mill-resort-y-suites",
  "aruba/courtyard": "courtyard-by-marriott-aruba-resort",
  "aruba/embassy-suites": "embassy-suites-by-hilton-aruba-resort",
  "aruba/barcelo": "barcelo-aruba",
  "aruba/riu-palace": "riu-palace-aruba-all-inclusive",
  "bogota/windsor-house": "hotel-windsor-house-inn-by-geh-suites",
  "bogota/bogota-plaza": "bogota-plaza-hotel",
  "bogota/sofitel-victoria-regia": "sofitel-bogota-victoria-regia",
  "cancun/melia-casa-maya": "melia-casa-maya-cancun",
  "cancun/sandos-cancun": "sandos-cancun-all-inclusive-adults-only",
  "san-andres/decameron-isleno": "decameron-isleno-all-inclusive",
};

// Foto real del hotel si el proveedor la tiene; si no, undefined y se usa una del destino.
export function fotoRealHotel(d: Destino, h: Hotel, ancho = 900): Foto | undefined {
  const slug = FICHA_PROVEEDOR[`${d.slug}/${h.slug}`];
  const ficha = slug ? buscarHotel(d.slug, slug) : undefined;
  return ficha?.i ? { src: fotoHotel(ficha, ancho), alt: `${h.nombre}, ${d.nombre}` } : undefined;
}

export const clavesFichaProveedor = () => Object.keys(FICHA_PROVEEDOR);
