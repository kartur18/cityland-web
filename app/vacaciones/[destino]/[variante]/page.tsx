import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaVac, { metadataVac } from "@/components/vacaciones/PaginaVac";
import { buscarPaginaVac, paginasLiberadas } from "@/lib/vacaciones/paginas";

// Se arman al publicar solo las tandas ya liberadas; las siguientes se generan el día que salen (revalidación diaria).
export const revalidate = 604800;
export const dynamicParams = true;

type Props = { params: Promise<{ destino: string; variante: string }> };

export function generateStaticParams() {
  return paginasLiberadas()
    .filter((p) => p.variante)
    .map((p) => ({ destino: p.destino.slug, variante: p.variante! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { destino, variante } = await params;
  const p = buscarPaginaVac(destino, variante);
  return p ? metadataVac(p) : {};
}

export default async function VariantePage({ params }: Props) {
  const { destino, variante } = await params;
  const p = buscarPaginaVac(destino, variante);
  if (!p) notFound();
  return <PaginaVac p={p} />;
}
