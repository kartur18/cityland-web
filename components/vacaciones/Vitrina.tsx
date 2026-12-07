import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Migas } from "@/components/paquetes-armados/Bloques";
import { BotonWhatsApp, CONTENEDOR_VAC } from "@/components/vacaciones/Portada";
import { buildWaUrl } from "@/components/constantes";
import { formatoUSD, NOTA_PRECIO_REFERENCIAL } from "@/lib/formato-precio";
import { desdeDestino } from "@/lib/vacaciones/precios";
import { nombreProducto } from "@/lib/vacaciones/textos";
import type { Destino } from "@/lib/vacaciones/tipos";

interface PropsVitrina {
  ruta: string;
  migas: { nombre: string; href?: string }[];
  etiqueta: string;
  h1: string;
  bajada: string;
  destinos: Destino[];
  soloTodoIncluido?: boolean;
}

// Índice de superlandings: una tarjeta por destino con foto, gancho y precio desde.
export default function Vitrina({ ruta, migas, etiqueta, h1, bajada, destinos, soloTodoIncluido }: PropsVitrina) {
  const wa = buildWaUrl({ mensajePersonalizado: `Hola, Cityland Travel. Quiero cotizar unas vacaciones (${h1}). ¿Me ayudan con opciones y precios?`, refWeb: `citylandtravel.com${ruta}` });
  return (
    <>
      <Navbar />
      <main className="bg-white text-[#0a1628]">
        <section className="bg-[#eaf1ff] py-10 md:py-14">
          <div className={CONTENEDOR_VAC}>
            <Migas items={migas} />
            <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#e30613]">{etiqueta}</p>
            <h1 className="mt-2 max-w-3xl text-balance text-[clamp(30px,4.6vw,46px)] font-extrabold leading-[1.05] tracking-tight">{h1}</h1>
            <p className="mt-3 max-w-2xl text-lg text-slate-600">{bajada}</p>
            <div className="mt-5">
              <BotonWhatsApp href={wa} />
            </div>
          </div>
        </section>
        <section className="py-12">
          <ul className={`${CONTENEDOR_VAC} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
            {destinos.map((d, i) => {
              const hoteles = soloTodoIncluido ? d.hoteles.filter((h) => h.todoIncluido) : d.hoteles;
              return (
                <li key={d.slug}>
                  <Link href={`/vacaciones/${d.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
                    <div className="relative aspect-[16/10] bg-slate-200">
                      <Image src={d.fotos[0].src} alt={d.fotos[0].alt} fill loading={i < 3 ? "eager" : undefined} fetchPriority={i === 0 ? "high" : undefined} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{d.pais}</p>
                      <h2 className="mt-1 text-xl font-extrabold">{nombreProducto(d)}</h2>
                      <p className="mt-1 text-sm text-slate-600">{d.gancho}</p>
                      <p className="mt-4 flex items-baseline gap-1.5">
                        <small className="text-sm font-bold">Desde</small>
                        <b className="text-2xl font-extrabold">{formatoUSD(desdeDestino(d, {}, hoteles))}</b>
                        <small className="text-xs text-slate-500">por persona · 5 días con vuelo</small>
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className={`${CONTENEDOR_VAC} mt-4 text-xs text-slate-500`}>{NOTA_PRECIO_REFERENCIAL}</p>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat href={wa} titulo="Cotiza tus vacaciones" subtitulo={h1} />
    </>
  );
}
