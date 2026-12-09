import Link from "next/link";
import FlagIcon from "@/components/icons/FlagIcon";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";

const RUTAS_ESTRELLA = [
  {
    titulo: "Madrid (Solo ida / Ida y vuelta)",
    subtitulo: "Paquete migratorio desde $799 · Vuelos I/V desde $1,150",
    pais: "España",
    href: "/lima-madrid",
    tag: "Top #1",
  },
  {
    titulo: "Barcelona (España)",
    subtitulo: "Vuelos y paquetes completos vía Madrid o directo",
    pais: "España",
    href: "/pasajes-a-barcelona",
    tag: "Europa",
  },
  {
    titulo: "Roma & Italia",
    subtitulo: "Milán, Roma, Turín y Florencia desde $849",
    pais: "Italia",
    href: "/italia",
    tag: "Migratorio",
  },
  {
    titulo: "París (Francia)",
    subtitulo: "París, Lyon y Marsella con carpeta completa",
    pais: "Francia",
    href: "/francia",
    tag: "Europa",
  },
  {
    titulo: "Punta Cana All Inclusive",
    subtitulo: "Resorts 5★ frente al mar · Todo Incluido desde $1,190",
    pais: "República Dominicana",
    href: "/vacaciones/punta-cana",
    tag: "Caribe",
  },
  {
    titulo: "Cartagena de Indias",
    subtitulo: "Vuelo directo + hotel + Islas del Rosario desde $899",
    pais: "Colombia",
    href: "/vacaciones/cartagena",
    tag: "Solo DNI",
  },
  {
    titulo: "Río de Janeiro",
    subtitulo: "Copacabana, Cristo Redentor y Pan de Azúcar desde $1,190",
    pais: "Brasil",
    href: "/destinos/rio-de-janeiro",
    tag: "Brasil",
  },
  {
    titulo: "Bogotá & Zipaquirá",
    subtitulo: "Vuelos directos y escapadas culturales desde Lima",
    pais: "Colombia",
    href: "/vuelos/lima-bogota",
    tag: "Solo DNI",
  },
  {
    titulo: "Ciudad de Panamá",
    subtitulo: "Canal de Panamá, playas y compras en Multiplaza",
    pais: "Panamá",
    href: "/destinos/panama",
    tag: "Sin Visa",
  },
  {
    titulo: "Miami & Orlando",
    subtitulo: "Playas, compras y parques Disney desde $1,390",
    pais: "Estados Unidos",
    href: "/destinos/miami-orlando",
    tag: "USA",
  },
  {
    titulo: "Vacaciones Todo Incluido",
    subtitulo: "Cancún, Aruba, San Andrés, Punta Cana y más",
    pais: "República Dominicana",
    href: "/vacaciones",
    tag: "Resorts",
  },
  {
    titulo: "Catálogo Completo",
    subtitulo: "Explora todos los paquetes, tours y salidas confirmadas",
    pais: "Perú",
    href: "/directorio",
    tag: "Ver Todo",
  },
];

export default function RutasEstrellaSEO() {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 block mb-1">
              Rutas principales desde Lima
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl text-[#0a1628] tracking-tight leading-none">
              DESTINOS ESTRELLA DE CITYLAND TRAVEL
            </h2>
          </div>
          <Link
            href="/directorio"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#0a1628] hover:text-red-600 transition-colors"
          >
            <span>Explorar directorio completo</span>
            <ArrowRightIcon className="w-4 h-4 fill-none stroke-current stroke-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {RUTAS_ESTRELLA.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group rounded-2xl border border-slate-200/90 bg-slate-50/60 hover:bg-white hover:border-slate-300 hover:shadow-md p-4 transition-all flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                  <FlagIcon pais={r.pais} className="w-4 h-3 shrink-0" />
                  <span>{r.pais}</span>
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 group-hover:border-red-200 group-hover:text-red-700 transition-colors">
                  {r.tag}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-[#0a1628] group-hover:text-red-600 transition-colors leading-snug">
                  {r.titulo}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {r.subtitulo}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
