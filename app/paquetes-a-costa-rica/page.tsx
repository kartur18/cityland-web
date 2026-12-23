import CircuitosHubPagina, { metadataHubCircuitos } from "@/components/CircuitosHubPagina";
import { buscarHubCircuitos } from "@/lib/hubs-circuitos";

export const revalidate = 604800;

const HUB = buscarHubCircuitos("/paquetes-a-costa-rica");

export const metadata = metadataHubCircuitos(HUB);

export default function PaquetesACostaRicaPage() {
  return <CircuitosHubPagina hub={HUB} />;
}
