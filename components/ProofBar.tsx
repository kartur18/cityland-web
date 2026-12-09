// Solo datos comprobables: nada de años, viajeros ni calificaciones que no se puedan sustentar.
export default function ProofBar() {
  const ITEMS = [
    { valor: "2 OFICINAS", label: "Atención presencial en Los Olivos", icono: "📍" },
    { valor: "SEPARA CON ADELANTO", label: "El saldo lo pagas antes de viajar", icono: "💳" },
    { valor: "BOLETA O FACTURA", label: "Comprobante electrónico SUNAT", icono: "🧾" },
    { valor: "RUC 20614914239", label: "Cityland Group E.I.R.L.", icono: "🛡️" },
  ];

  return (
    <section
      aria-label="Respaldo oficial Cityland Travel"
      className="bg-white border-b border-slate-200/80 py-5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {ITEMS.map((item) => (
            <div
              key={item.valor}
              className="flex items-center gap-3 rounded-2xl px-3.5 py-2.5 hover:bg-slate-50 transition-colors"
            >
              <span className="text-xl shrink-0" aria-hidden="true">
                {item.icono}
              </span>
              <div className="min-w-0">
                <div className="font-[family-name:var(--font-bebas)] text-xl sm:text-2xl text-[#0a1628] tracking-wide leading-none truncate">
                  {item.valor}
                </div>
                <p className="text-[11px] font-medium text-slate-500 mt-0.5 truncate">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
