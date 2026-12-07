import type { Foto } from "@/lib/vacaciones/tipos";

const u = (id: string) => `https://images.unsplash.com/${id}?w=1600&q=80`;

// Fotos libres de Unsplash, revisadas a ojo el 6-dic-2026: cada una muestra su destino. La primera es la portada.
export const FOTOS_VAC: Record<string, Foto[]> = {
  "punta-cana": [
    { src: u("photo-1692017827893-f97d95397b49"), alt: "Playa con palmeras en Punta Cana" },
    { src: u("photo-1729530687669-9cc04a5e6f63"), alt: "Costa de Punta Cana desde el aire" },
    { src: u("photo-1635450695849-bde4bea19b5f"), alt: "Mar turquesa de Punta Cana" },
    { src: u("photo-1705507972578-78537a2dda73"), alt: "Playa de resort en Punta Cana" },
    { src: u("photo-1605588374530-984806df6b9f"), alt: "Playa de Punta Cana desde el aire" },
    { src: u("photo-1682957093349-0e83f097e1c4"), alt: "Marina de Punta Cana" },
  ],
  cartagena: [
    { src: u("photo-1534943441045-1009d7cb0bb9"), alt: "Ciudad Amurallada de Cartagena" },
    { src: u("photo-1536308037887-165852797016"), alt: "Casas coloniales de colores en Cartagena" },
    { src: u("photo-1767743364534-15bf2ea67781"), alt: "Torre del Reloj, Cartagena" },
    { src: u("photo-1651421479936-e24edc3e3143"), alt: "Murallas de Cartagena al atardecer" },
    { src: u("photo-1714686375664-5f43a00051ea"), alt: "Calle colorida del centro de Cartagena" },
    { src: u("photo-1633394027858-fff49145f120"), alt: "Cartagena vista desde la muralla" },
  ],
  aruba: [
    { src: u("photo-1678449784100-6216fa9b0330"), alt: "Playa de arena blanca en Aruba" },
    { src: u("photo-1709147854324-8ad3d6a6ba76"), alt: "Árbol fofoti en la playa, Aruba" },
    { src: u("photo-1709147854339-b98a3abf8516"), alt: "Árbol fofoti frente al mar, Aruba" },
    { src: u("photo-1683782440921-823862401342"), alt: "Arashi Beach al atardecer, Aruba" },
    { src: u("photo-1678449784319-423c621569b9"), alt: "Flamencos en la playa, Aruba" },
    { src: u("photo-1678449784071-9b231055f636"), alt: "Costa de Aruba desde el aire" },
  ],
  "rio-de-janeiro": [
    { src: u("photo-1777952835597-e0af6659357b"), alt: "Playa de Copacabana, Río de Janeiro" },
    { src: u("photo-1683331404237-64c763c70f5b"), alt: "Cristo Redentor, Río de Janeiro" },
    { src: u("photo-1700677866571-43199bcbc593"), alt: "Río de Janeiro y la bahía desde el Corcovado" },
    { src: u("photo-1785772634807-ab48aa0ae728"), alt: "Playa de Copacabana" },
    { src: u("photo-1775958489123-2101d2be03d4"), alt: "Río de Janeiro al atardecer" },
  ],
  panama: [
    { src: u("photo-1632505702897-cc41b0ba3b64"), alt: "Skyline de Ciudad de Panamá" },
    { src: u("photo-1776599114773-de5a27e1d039"), alt: "Barco en el Canal de Panamá" },
    { src: u("photo-1656781313303-51379444b553"), alt: "Casco Viejo de Panamá" },
    { src: u("photo-1773424210357-7ba8d1b2e0f3"), alt: "Cinta Costera, Ciudad de Panamá" },
    { src: u("photo-1791607769820-341cf4f5b827"), alt: "Esclusas de Miraflores, Canal de Panamá" },
    { src: u("photo-1707485318629-dfd15ab0945f"), alt: "Playa de San Blas, Panamá" },
  ],
  bogota: [
    { src: u("photo-1633624474879-62d10ff6baf3"), alt: "Bogotá vista desde Monserrate" },
    { src: u("photo-1720067392108-89b9485aa090"), alt: "Santuario de Monserrate, Bogotá" },
    { src: u("photo-1724027212141-7244bc12678a"), alt: "Catedral de Sal de Zipaquirá" },
    { src: u("photo-1759375253713-bde59f4f5596"), alt: "La Candelaria, Bogotá" },
    { src: u("photo-1568632234157-ce7aecd03d0d"), alt: "Bogotá y los cerros orientales" },
    { src: u("photo-1622343782402-94ea774c4f61"), alt: "Cruz de la Catedral de Sal" },
  ],
  cancun: [
    { src: u("photo-1630252565669-ffb434c795e2"), alt: "Zona Hotelera de Cancún" },
    { src: u("photo-1630252421399-ddde79af47b3"), alt: "Playa de arena blanca en Cancún" },
    { src: u("photo-1510097467424-192d713fd8b2"), alt: "Hoteles frente al Caribe en Cancún" },
    { src: u("photo-1602088113235-229c19758e9f"), alt: "Playa de Cancún" },
    { src: u("photo-1504814532849-cff240bbc503"), alt: "Ruinas de Tulum frente al mar" },
    { src: u("photo-1775159363607-c78429fe81af"), alt: "Tulum, Riviera Maya" },
  ],
  varadero: [
    { src: u("photo-1711922729222-54107d20c970"), alt: "Playa de Varadero desde el aire" },
    { src: u("photo-1600467181387-024810c612cb"), alt: "Mar turquesa de Varadero" },
    { src: u("photo-1704160438736-3961842afe7e"), alt: "Olas de Varadero" },
  ],
  "san-andres": [
    { src: u("photo-1787411689669-89390feab8c2"), alt: "Cayo con palmeras frente a San Andrés" },
    { src: u("photo-1717604553339-b9d31f501f3b"), alt: "Bahía de San Andrés" },
    { src: u("photo-1787411733658-8596a6e4b86f"), alt: "Costa de San Andrés" },
  ],
  curazao: [
    { src: u("photo-1636517031771-46f4032c895f"), alt: "Casas de colores de Willemstad, Curazao" },
    { src: u("photo-1724598260678-644e11a6febf"), alt: "Playa de Curazao desde el aire" },
    { src: u("photo-1718674640497-30281a815522"), alt: "Fachadas de Willemstad" },
    { src: u("photo-1648512558254-562df2f2e86a"), alt: "Bahía de Santa Ana, Willemstad" },
    { src: u("photo-1596394976386-562d534e51a5"), alt: "Willemstad junto al agua" },
    { src: u("photo-1724597837785-09f3f1c04e51"), alt: "Bahía de Willemstad" },
  ],
};

// Rota las fotos para que páginas hermanas no repitan la misma portada.
export function fotoPorIndice(fotos: Foto[], i: number): Foto {
  return fotos[((i % fotos.length) + fotos.length) % fotos.length];
}
