import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PaginaVac, { metadataVac } from "@/components/vacaciones/PaginaVac";
import { DESTINOS_VAC } from "@/lib/vacaciones/destinos";
import { buscarPaginaVac } from "@/lib/vacaciones/paginas";

export const revalidate = 604800;

type Props = { params: Promise<{ destino: string }> };

export function generateStaticParams() {
  return DESTINOS_VAC.map((d) => ({ destino: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = buscarPaginaVac((await params).destino);
  return p ? metadataVac(p) : {};
}

export default async function SuperlandingPage({ params }: Props) {
  const p = buscarPaginaVac((await params).destino);
  if (!p) notFound();
  return <PaginaVac p={p} />;
}
