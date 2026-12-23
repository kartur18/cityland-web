import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPaquete, { metadataPaqueteMegaTravel } from "@/components/viajes-internacionales/LandingPaquete";
import { buscarPaquetePorSlug, obtenerPaquetes } from "@/lib/megatravel/catalogo";

export const revalidate = 2592000;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return obtenerPaquetes().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = buscarPaquetePorSlug((await params).slug);
  return p ? metadataPaqueteMegaTravel(p) : {};
}

export default async function PaqueteInternacionalPage({ params }: Props) {
  const p = buscarPaquetePorSlug((await params).slug);
  if (!p) notFound();
  return <LandingPaquete paquete={p} />;
}
