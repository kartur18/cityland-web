import Image from "next/image";
import Link from "next/link";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";

const COLECCIONES = [
  {
    titulo: "Paquetes Migratorios",
    subtitulo: "España, Italia y Francia · Solo ida",
    precio: "Desde $799",
    href: "/paquetes-migratorios",
    img: "/images/espana/puerta-de-alcala.jpg",
    badge: "Más pedido",
  },
  {
    titulo: "Vuelos Lima – Madrid",
    subtitulo: "Ida y vuelta con equipaje e impuestos",
    precio: "Desde $1,150",
    href: "/lima-madrid",
    img: "/images/espana/gran-via-metropolis.jpg",
    badge: "Directo / Escalas",
  },
  {
    titulo: "Caribe Todo Incluido",
    subtitulo: "Punta Cana, Cancún, Cartagena y San Andrés",
    precio: "Desde $899",
    href: "/vacaciones",
    img: "/images/destinos/punta-cana.webp",
    badge: "Resorts 5★",
  },
  {
    titulo: "Sudamérica & USA",
    subtitulo: "Río de Janeiro, Bogotá, Panamá y Miami",
    precio: "Desde $649",
    href: "/destinos",
    img: "/images/destinos/rio-de-janeiro.webp",
    badge: "Salidas 2026",
  },
];

export default function CategoriasExploracion() {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 block mb-1">
              Elige tu estilo de viaje
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl text-[#0a1628] tracking-tight leading-none">
              ¿QUÉ ESTÁS BUSCANDO HOY?
            </h2>
          </div>
          <Link
            href="/directorio"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 hover:text-red-600 transition-colors"
          >
            <span>Ver todo el catálogo</span>
            <ArrowRightIcon className="w-4 h-4 fill-none stroke-current stroke-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {COLECCIONES.map((col) => (
            <Link
              key={col.href}
              href={col.href}
              className="card-interactive group relative h-64 sm:h-72 rounded-3xl overflow-hidden bg-slate-900 shadow-md block"
            >
              <Image
                src={col.img}
                alt={col.titulo}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

              <div className="absolute top-3.5 left-3.5">
                <span className="inline-block bg-white/95 backdrop-blur-md text-[#0a1628] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {col.badge}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-xs font-extrabold text-amber-300 block mb-0.5">
                  {col.precio} USD
                </span>
                <h3 className="text-lg font-extrabold leading-tight group-hover:text-amber-300 transition-colors">
                  {col.titulo}
                </h3>
                <p className="text-xs text-slate-200 mt-1 line-clamp-1">
                  {col.subtitulo}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
