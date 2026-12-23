import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaLMVista, { metadataLM } from "@/components/lima-madrid/PaginaLM";
import { buscarPaginaLM, paginasLiberadasLM } from "@/lib/lima-madrid/paginas";

// Se arman al publicar solo las tandas ya liberadas; las siguientes se generan el día que salen (revalidación diaria).
export const revalidate = 604800;
export const dynamicParams = true;

type Props = { params: Promise<{ variante: string }> };

export function generateStaticParams() {
  return paginasLiberadasLM()
    .filter((p) => p.variante)
    .map((p) => ({ variante: p.variante! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = buscarPaginaLM((await params).variante);
  return p ? metadataLM(p) : {};
}

export default async function VarianteLMPage({ params }: Props) {
  const p = buscarPaginaLM((await params).variante);
  if (!p) notFound();
  return <PaginaLMVista p={p} />;
}
