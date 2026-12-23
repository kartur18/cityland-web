import { respuestaXml, urlsDeSitemap, xmlUrlset } from "@/lib/sitemap-urls";

export const revalidate = 604800;

export function GET() {
  return respuestaXml(xmlUrlset(urlsDeSitemap("paquetes-turisticos"), "paquetes-turisticos"));
}
