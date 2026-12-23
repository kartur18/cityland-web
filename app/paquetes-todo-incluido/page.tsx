import HubPaisPagina, { metadataHub } from "@/components/HubPaisPagina";
import { HUBS_PAIS } from "@/lib/hubs-pais";

const HUB = HUBS_PAIS.todoIncluido;

// Sin esto la página quedaba fija al día del despliegue y seguía mostrando salidas ya pasadas.
export const revalidate = 2592000;

export const metadata = metadataHub(HUB);

export default function PaquetesTodoIncluidoPage() {
  return <HubPaisPagina hub={HUB} />;
}
