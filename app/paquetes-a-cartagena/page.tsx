import HubPaisPagina, { metadataHub } from "@/components/HubPaisPagina";
import { HUBS_PAIS } from "@/lib/hubs-pais";

const HUB = HUBS_PAIS.cartagena;

// Sin esto la página quedaba fija al día del despliegue y seguía mostrando salidas ya pasadas.
export const revalidate = 604800;

export const metadata = metadataHub(HUB);

export default function PaquetesCartagenaPage() {
  return <HubPaisPagina hub={HUB} />;
}
