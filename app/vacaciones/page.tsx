import type { Metadata } from "next";
import Vitrina from "@/components/vacaciones/Vitrina";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";
import { DESTINOS_VAC } from "@/lib/vacaciones/destinos";

export const metadata: Metadata = {
  title: { absolute: "Paquetes de vacaciones desde Lima con vuelo y hotel | Cityland Travel" },
  description: "Punta Cana, Cartagena, Aruba, Río de Janeiro, Panamá, Bogotá y todo incluido en el Caribe: vuelo desde Lima, hotel y traslados. Precios desde, cotiza por WhatsApp.",
  alternates: { canonical: `${URL_BASE_SEO}/vacaciones` },
};

export default function VacacionesPage() {
  return (
    <Vitrina
      ruta="/vacaciones"
      migas={[{ nombre: "Inicio", href: "/" }, { nombre: "Vacaciones" }]}
      etiqueta="Vacaciones 2027"
      h1="Paquetes de vacaciones con vuelo desde Lima"
      bajada="Vuelo, hotel y traslados en un solo precio. Elige tu destino y mira cuánto cuesta según el mes, los días y el hotel."
      destinos={DESTINOS_VAC}
    />
  );
}
