import Link from "next/link";
import { formatoUSD } from "@/lib/formato-precio";
import { buscarDestinoVac } from "@/lib/vacaciones/destinos";
import { desdeDestino } from "@/lib/vacaciones/precios";

// Páginas viejas por país → su superlanding con vuelo, para que el cliente vea primero el precio completo (con vuelo desde Lima).
const DESDE_RUTA: Record<string, string> = {
  "/paquetes-a-punta-cana": "punta-cana",
  "/paquetes-a-cartagena": "cartagena",
  "/paquetes-a-aruba": "aruba",
  "/paquetes-a-panama": "panama",
  "/paquetes-a-cancun": "cancun",
  "/paquetes-a-san-andres": "san-andres",
  "/paquetes-a-brasil": "rio-de-janeiro",
  "/paquetes-a-colombia": "bogota",
};

export default function EnlaceVacaciones({ ruta }: { ruta: string }) {
  const d = buscarDestinoVac(DESDE_RUTA[ruta] ?? "");
  if (!d) return null;
  return (
    <Link
      href={`/vacaciones/${d.slug}`}
      className="flex flex-col gap-3 rounded-3xl bg-[#0a1628] p-6 text-white transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
    >
      <span>
        <strong className="block text-xl">Paquete a {d.nombre} con vuelo desde Lima</strong>
        <span className="text-base text-white/80">
          Vuelo, hotel y traslados, desde <strong className="text-white">{formatoUSD(desdeDestino(d))}</strong> por persona.
        </span>
      </span>
      <span className="shrink-0 rounded-full bg-[#15803d] px-5 py-3 text-base font-extrabold">Ver hoteles y precios →</span>
    </Link>
  );
}
