import { respuestaXml, xmlIndice } from "@/lib/sitemap-urls";

export const revalidate = 604800;

export function GET() {
  return respuestaXml(xmlIndice());
}
