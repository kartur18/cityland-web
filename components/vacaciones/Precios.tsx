import Image from "next/image";
import Link from "next/link";
import { MapPin, Star } from "lucide-react";
import { CONTENEDOR_VAC, Titulo } from "@/components/vacaciones/Portada";
import { fotoRealHotel } from "@/lib/vacaciones/fotos-hotel";
import { formatoUSD, NOTA_PRECIO_REFERENCIAL } from "@/lib/formato-precio";
import { fotoPorIndice } from "@/lib/vacaciones/fotos";
import { precioHotel, type Consulta } from "@/lib/vacaciones/precios";
import type { Destino, Hotel } from "@/lib/vacaciones/tipos";

const Estrellas = ({ n }: { n: number }) => (
  <span className="inline-flex" role="img" aria-label={`${n} estrellas`}>
    {Array.from({ length: n }, (_, i) => (
      <Star key={i} aria-hidden="true" className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
    ))}
  </span>
);

interface PropsHoteles {
  destino: Destino;
  hoteles: Hotel[];
  consulta: Consulta;
  titulo: string;
  // Ruta del hotel si su página ya está publicada; si no, la tarjeta solo lleva a WhatsApp.
  rutaHotel: (h: Hotel) => string | undefined;
  waHotel: (h: Hotel, precio: number) => string;
}

export function Hoteles({ destino, hoteles, consulta, titulo, rutaHotel, waHotel }: PropsHoteles) {
  return (
    <section className="py-10">
      <div className={CONTENEDOR_VAC}>
        <Titulo id="hoteles" etiqueta="Hoteles" titulo={titulo} />
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hoteles.map((h, i) => {
            const precio = precioHotel(h, destino, consulta);
            const ruta = rutaHotel(h);
            const foto = fotoRealHotel(destino, h) ?? fotoPorIndice(destino.fotos, i + 1);
            return (
              <li key={h.slug} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] bg-slate-200">
                  <Image src={foto.src} alt={foto.alt} fill loading="lazy" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 92vw" className="object-cover" />
                  <span className="absolute left-3 top-3 rounded-md bg-[#0a1628] px-2 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white">
                    {h.todoIncluido ? "Todo incluido" : "Con desayuno"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <Estrellas n={h.estrellas} />
                  <h3 className="mt-1 text-lg font-extrabold leading-snug text-[#0a1628]">
                    {ruta ? (
                      <Link href={ruta} className="hover:underline">
                        {h.nombre}
                      </Link>
                    ) : (
                      h.nombre
                    )}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    {h.zona}
                  </p>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{h.nota.charAt(0).toUpperCase() + h.nota.slice(1)}.</p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <p className="leading-tight">
                      <small className="block text-xs font-semibold text-slate-500">Con vuelo y traslados, desde</small>
                      <b className="text-2xl font-extrabold text-[#0a1628]">{formatoUSD(precio)}</b>
                    </p>
                    <a
                      href={waHotel(h, precio)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta-wa=""
                      className="inline-flex min-h-[44px] items-center rounded-xl bg-[#eaf1ff] px-4 text-sm font-extrabold text-[#0a1628] hover:bg-[#dbe7ff]"
                    >
                      Cotizar
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-slate-500">{NOTA_PRECIO_REFERENCIAL} Por persona en habitación doble: vuelo ida y vuelta desde Lima, hotel, traslados y asistencia.</p>
      </div>
    </section>
  );
}
