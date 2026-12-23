import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HubInternacional from "@/components/viajes-internacionales/HubInternacional";
import {
  buscarCategoria,
  obtenerCategorias,
  paquetesPorCategoria,
} from "@/lib/megatravel/catalogo";
import { URL_BASE_SEO } from "@/lib/seo-arquitectura";

export const revalidate = 2592000;

type Props = { params: Promise<{ categoria: string }> };

export function generateStaticParams() {
  return obtenerCategorias().map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = buscarCategoria((await params).categoria);
  if (!cat) return {};
  return {
    title: cat.tituloSeo,
    description: cat.descripcionSeo,
    alternates: { canonical: `${URL_BASE_SEO}/viajes-internacionales/${cat.slug}` },
  };
}

export default async function CategoriaInternacionalPage({ params }: Props) {
  const cat = buscarCategoria((await params).categoria);
  if (!cat) notFound();
  const paquetes = paquetesPorCategoria(cat.slug);
  return <HubInternacional categoriaActual={cat} paquetes={paquetes} />;
}
