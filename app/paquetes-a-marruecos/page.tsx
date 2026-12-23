import CircuitosHubPagina, { metadataHubCircuitos } from "@/components/CircuitosHubPagina";
import { buscarHubCircuitos } from "@/lib/hubs-circuitos";

export const revalidate = 604800;

const HUB = buscarHubCircuitos("/paquetes-a-marruecos");

export const metadata = metadataHubCircuitos(HUB);

export default function PaquetesAMarruecosPage() {
  return <CircuitosHubPagina hub={HUB} />;
}
