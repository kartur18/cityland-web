import type { Metadata } from "next";
import HubInternacional from "@/components/viajes-internacionales/HubInternacional";
import { obtenerPaquetes } from "@/lib/megatravel/catalogo";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";

export const revalidate = 2592000;

export const metadata: Metadata = {
  title: "Viajes Internacionales 2x1 y Circuitos desde Perú | Cityland Travel",
  description:
    "Paquetes internacionales 2x1, circuitos por Europa, Turquía, Dubái, Punta Cana, Japón, Egipto y Tailandia desde Lima. Precios en USD y asesoría por WhatsApp.",
  alternates: { canonical: `${URL_BASE_SEO}/viajes-internacionales` },
};

export default function ViajesInternacionalesPage() {
  const paquetes = obtenerPaquetes();
  return <HubInternacional paquetes={paquetes} />;
}
