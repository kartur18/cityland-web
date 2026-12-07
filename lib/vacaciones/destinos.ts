import { ARUBA, BOGOTA, CARTAGENA, PANAMA, PUNTA_CANA, RIO } from "@/lib/vacaciones/destinos-principales";
import { CANCUN, CURAZAO, SAN_ANDRES, VARADERO } from "@/lib/vacaciones/destinos-todo-incluido";
import type { Destino } from "@/lib/vacaciones/tipos";

// El orden manda en las tandas: primero lo que más vende.
export const DESTINOS_VAC: Destino[] = [PUNTA_CANA, CARTAGENA, ARUBA, RIO, PANAMA, BOGOTA, CANCUN, SAN_ANDRES, CURAZAO, VARADERO];

export const buscarDestinoVac = (slug: string) => DESTINOS_VAC.find((d) => d.slug === slug);
