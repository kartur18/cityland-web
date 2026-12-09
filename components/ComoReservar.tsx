import Link from "next/link";
import { WA_LINK } from "@/components/constantes";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

const PASOS = [
  {
    numero: "01",
    titulo: "Cotizas tu ruta en 30 segundos",
    descripcion:
      "Indícanos tu destino, mes de viaje y cantidad de personas. Un asesor real te envía opciones claras por WhatsApp.",
  },
  {
    numero: "02",
    titulo: "Separas con un adelanto",
    descripcion:
      "Congelas tu tarifa con contrato, comprobante electrónico SUNAT (boleta o factura) y código de reserva PNR verificable.",
  },
  {
    numero: "03",
    titulo: "Viajas con todo resuelto",
    descripcion:
      "Recibes tu carpeta completa, check-in realizado 24 horas antes del vuelo y acompañamiento directo hasta tu destino.",
  },
];

export default function ComoReservar() {
  return (
    <section className="py-14 sm:py-18 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 block mb-1">
              Proceso simple y transparente
            </span>
            <h2 className="font-[family-name:var(--font-bebas)] text-3xl sm:text-4xl text-[#0a1628] tracking-tight leading-none">
              ASÍ RESERVAS TU VIAJE CON CITYLAND
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/canales-oficiales"
              className="text-xs font-bold text-slate-600 hover:text-[#0a1628] underline underline-offset-4"
            >
              Verificar cuentas oficiales
            </Link>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-pulse inline-flex items-center gap-2 bg-[#15803d] hover:bg-[#166534] text-white px-4 py-2.5 rounded-xl text-xs font-extrabold"
            >
              <WhatsAppIcon size={15} />
              <span>Hablar con un asesor</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PASOS.map((paso) => (
            <div
              key={paso.numero}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md transition-shadow"
            >
              <span className="font-[family-name:var(--font-bebas)] text-4xl text-red-600/90 leading-none block mb-3">
                {paso.numero}
              </span>
              <h3 className="text-lg font-extrabold text-[#0a1628] mb-2">
                {paso.titulo}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {paso.descripcion}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
