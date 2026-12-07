import type { Metadata } from "next";
import Vitrina from "@/components/vacaciones/Vitrina";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";
import { DESTINOS_VAC } from "@/lib/vacaciones/destinos";

// Playas con hoteles todo incluido: las del hub y las superlandings de playa que también los tienen.
const DESTINOS = DESTINOS_VAC.filter((d) => d.grupo === "todo-incluido" || d.hoteles.some((h) => h.todoIncluido));

export const metadata: Metadata = {
  title: { absolute: "Paquetes todo incluido desde Lima: Caribe con vuelo | Cityland Travel" },
  description: "Todo incluido en Punta Cana, Cancún, Aruba, Cartagena, San Andrés, Curazao y Varadero con vuelo desde Lima, hotel y traslados. Precios desde por persona.",
  alternates: { canonical: `${URL_BASE_SEO}/vacaciones/todo-incluido` },
};

export default function TodoIncluidoPage() {
  return (
    <Vitrina
      ruta="/vacaciones/todo-incluido"
      migas={[{ nombre: "Inicio", href: "/" }, { nombre: "Vacaciones", href: "/vacaciones" }, { nombre: "Todo incluido" }]}
      etiqueta="Todo incluido"
      h1="Paquetes todo incluido con vuelo desde Lima"
      bajada="Comidas, bebidas y hotel frente al mar en un solo pago. Compara destinos y precios desde por persona."
      destinos={DESTINOS}
      soloTodoIncluido
    />
  );
}
