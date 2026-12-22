// Módulo liviano (~2 KB) de contacto y enlaces WhatsApp para componentes "use client".
// Evita arrastrar components/constantes.ts (140 KB) al bundle de navegador de todas las páginas.

export const EMPRESA_NOMBRE = "Cityland Travel";
export const EMPRESA_RAZON_SOCIAL = "Cityland Group E.I.R.L.";
export const EMPRESA_RUC = "20614914239";
export const EMPRESA_DIRECCION = "Av. Antúnez de Mayolo N. 814, Los Olivos, Lima";
export const EMPRESA_HORARIO = "Lunes a Sábado: 9:00 am - 7:00 pm";

export const OFICINAS = [
  {
    nombre: "Oficina Antúnez de Mayolo",
    direccion: "Av. Santiago Antúnez de Mayolo 814, Urb. Mercurio, Los Olivos, Lima",
    razonSocial: "Cityland Group E.I.R.L.",
    ruc: "20614914239",
    mapa: "https://www.google.com/maps/search/?api=1&query=Av.+Antunez+de+Mayolo+814+Los+Olivos+Lima",
  },
  {
    nombre: "Oficina Angélica Gamarra",
    direccion: "Av. Angélica Gamarra 763, Los Olivos, Lima",
    razonSocial: "Cityland Travel S.A.C.",
    ruc: "20611406305",
    mapa: "https://www.google.com/maps/search/?api=1&query=Av.+Angelica+Gamarra+763+Los+Olivos+Lima",
  },
] as const;

export const WHATSAPP_OFICIALES = [
  { numero: "+51 944 103 890", uso: "Cotizaciones desde la web y ventas" },
  { numero: "+51 941 551 530", uso: "Ventas y atención de clientes" },
] as const;

export const RESENAS_GOOGLE_URL = "https://www.google.com/maps/search/?api=1&query=Cityland+Travel+Los+Olivos";

export const NUMERO_WHATSAPP_OFICIAL = "51944103890";
export const TELEFONO = "+51944103890";
export const TELEFONO_FORMATEADO = "+51 944 103 890";
export const TIPO_CAMBIO_REF = 3.75;
export const CATALOGO_LINK = "#paquetes";

export const TODOS_LOS_NUMEROS_WHATSAPP = [NUMERO_WHATSAPP_OFICIAL] as const;

export const WHATSAPP_ROUTING = {
  europa: [NUMERO_WHATSAPP_OFICIAL],
  caribe: [NUMERO_WHATSAPP_OFICIAL],
  general: [NUMERO_WHATSAPP_OFICIAL],
};

export function getNumeroWhatsapp(): string {
  return NUMERO_WHATSAPP_OFICIAL;
}

export function buildWaUrl(params: {
  categoria?: "europa" | "caribe" | "general" | string;
  destino?: string;
  tipo?: string;
  precioUSD?: number;
  duracion?: string;
  mensajePersonalizado?: string;
  texto?: string;
  refWeb?: string;
}): string {
  const num = getNumeroWhatsapp();
  const refEtiqueta =
    params.refWeb ||
    (params.destino
      ? `citylandtravel.com [${params.destino}${params.tipo ? ` · ${params.tipo}` : ""}]`
      : "citylandtravel.com [Web Oficial]");

  const customText = params.mensajePersonalizado || params.texto;
  if (customText) {
    const finalCustom = customText.includes("📍 Ref Web:")
      ? customText
      : `${customText}\n\n📍 Ref Web: ${refEtiqueta}`;
    return `https://wa.me/${num}?text=${encodeURIComponent(finalCustom)}`;
  }

  let texto = `¡Hola Cityland Travel! Vi su página web y deseo cotizar un viaje con un asesor especializado.`;
  if (params.destino && params.precioUSD) {
    texto = `¡Hola Cityland Travel! Vi en su web el paquete ${params.tipo || "Todo Incluido"} a ${params.destino}${params.duracion ? ` (${params.duracion})` : ""} desde $${params.precioUSD} USD. Deseo cotizar con un asesor para viajar separando con un adelanto.`;
  } else if (params.destino) {
    texto = `¡Hola Cityland Travel! Deseo cotizar paquetes y vuelos a ${params.destino} saliendo desde Lima. ¿Tienen cupos disponibles?`;
  }

  const textoConRef = texto.includes("📍 Ref Web:")
    ? texto
    : `${texto}\n\n📍 Ref Web: ${refEtiqueta}`;

  return `https://wa.me/${num}?text=${encodeURIComponent(textoConRef)}`;
}

export function waLink(
  mensaje: string,
  categoria: "europa" | "caribe" | "general" = "general",
  refWeb?: string
): string {
  const num = getNumeroWhatsapp();
  const refEtiqueta = refWeb || `citylandtravel.com [${categoria.toUpperCase()}]`;
  const finalMsg = mensaje.includes("📍 Ref Web:")
    ? mensaje
    : `${mensaje}\n\n📍 Ref Web: ${refEtiqueta}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(finalMsg)}`;
}

export function armarLinkWhatsApp(mensaje: string, refWeb?: string): string {
  return waLink(mensaje, "general", refWeb);
}

export function buildWhatsAppHref(mensaje: string, refWeb?: string): string {
  return waLink(mensaje, "europa", refWeb);
}

export const WA_LINK = buildWaUrl({
  categoria: "general",
  mensajePersonalizado:
    "¡Hola Cityland Travel! Vi su web oficial y deseo cotizar paquetes y vuelos con un asesor.",
  refWeb: "citylandtravel.com [Contacto General]",
});
