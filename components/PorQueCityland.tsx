import { OFICINAS } from "@/components/constantes";

// Responde la duda «¿por qué no lo compro yo por internet?». Solo hechos que se pueden comprobar (25-oct-2026).
const RAZONES: readonly { titulo: string; texto: string }[] = [
  {
    titulo: "Oficinas de verdad en Los Olivos",
    texto: `Puedes venir a ${OFICINAS.length} oficinas físicas, con RUC registrado en SUNAT, y hablar cara a cara con tu asesora.`,
  },
  {
    titulo: "Separas con un adelanto",
    texto: "No pagas todo de golpe: separas tu viaje con un adelanto y completas antes de viajar.",
  },
  {
    titulo: "Pagas como prefieras",
    texto: "Yape, Plin, transferencia, tarjeta o en efectivo en la oficina.",
  },
  {
    titulo: "Una persona que te responde",
    texto: "Si cambia tu vuelo o necesitas mover la fecha, escribes a tu asesora por WhatsApp y lo gestiona contigo, según las condiciones de tu tarifa.",
  },
  {
    titulo: "Todo en un solo lugar",
    texto: "Vuelo, hotel, traslados, seguro de viaje y tours en una sola compra, sin armarlo por tu cuenta en varias páginas.",
  },
  {
    titulo: "Te decimos qué documentos llevas",
    texto: "Antes de pagar te confirmamos si necesitas pasaporte, visa o solo DNI, para que no tengas sorpresas en el aeropuerto.",
  },
];

const RAZONES_CLAVE = [RAZONES[0], RAZONES[1], RAZONES[5]];

export default function PorQueCityland({ destino }: { destino: string }) {
  return (
    <section className="bg-slate-50 py-8 sm:py-10 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#0a1628]">
          Por qué comprar tu viaje a {destino} con Cityland
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {RAZONES_CLAVE.map((r) => (
            <li key={r.titulo} className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1">
              <h3 className="font-extrabold text-[#0a1628]">{r.titulo}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{r.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
