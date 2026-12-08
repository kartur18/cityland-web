import Link from "next/link";
import type { MigaDePanSEO } from "@/lib/seo-arquitectura";

export function SeoBreadcrumbs({ migas }: { migas: MigaDePanSEO[] }) {
  if (!migas || migas.length === 0) return null;

  return (
    <nav
      aria-label="Ruta de navegación"
      className="bg-slate-50 border-b border-slate-200/80 py-2.5 px-4 sm:px-6"
    >
      <ol className="max-w-7xl mx-auto flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-slate-600">
        {migas.map((m, idx) => {
          const esUltimo = idx === migas.length - 1;
          return (
            <li key={`${m.url}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <span className="text-slate-400 select-none">/</span>}
              {esUltimo ? (
                <span className="font-bold text-[#0a1628]" aria-current="page">
                  {m.nombre}
                </span>
              ) : (
                <Link
                  href={m.url}
                  className="hover:text-red-600 font-medium transition-colors"
                >
                  {m.nombre}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
