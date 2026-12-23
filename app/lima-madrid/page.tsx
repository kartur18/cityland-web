import type { Metadata } from "next";
import PaginaLMVista, { metadataLM } from "@/components/lima-madrid/PaginaLM";
import { buscarPaginaLM } from "@/lib/lima-madrid/paginas";

export const revalidate = 604800;

export function generateMetadata(): Metadata {
  return metadataLM(buscarPaginaLM()!);
}

export default function LimaMadridPage() {
  return <PaginaLMVista p={buscarPaginaLM()!} />;
}
