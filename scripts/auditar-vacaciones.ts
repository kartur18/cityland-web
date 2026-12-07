// Auditoría de las landings de vacaciones: fotos reales de hotel y tabla de precio por mes.
import { buscarDestinoVac } from "@/lib/vacaciones/destinos";
import { clavesFichaProveedor, fotoRealHotel } from "@/lib/vacaciones/fotos-hotel";
import { mesesVac } from "@/lib/vacaciones/meses";
import { paginasLiberadas } from "@/lib/vacaciones/paginas";
import { desdePagina } from "@/lib/vacaciones/textos";

const fallas: string[] = [];
for (const clave of clavesFichaProveedor()) {
  const [dest, hotel] = clave.split("/");
  const d = buscarDestinoVac(dest);
  const h = d?.hoteles.find((x) => x.slug === hotel);
  if (!d || !h) { fallas.push(`${clave}: no existe en vacaciones`); continue; }
  if (!fotoRealHotel(d, h)) fallas.push(`${clave}: el proveedor no tiene foto`);
}
const paginas = paginasLiberadas();
for (const p of paginas) {
  const meses = mesesVac(p);
  if (meses.length !== 12) fallas.push(`${p.variante}: ${meses.length} meses`);
  if (meses.some((m) => !(m.precio > 0))) fallas.push(`${p.variante}: precio inválido`);
  // En una página de mes, su celda debe mostrar el mismo «desde» que la portada.
  if (p.mes && !p.especial && meses[p.mes - 1].precio !== desdePagina(p)) fallas.push(`${p.destino.slug}/${p.variante}: mes ${meses[p.mes - 1].precio} ≠ desde ${desdePagina(p)}`);
  if (meses.filter((m) => m.actual).length > 1) fallas.push(`${p.variante}: más de un mes marcado`);
}
console.log(`Páginas: ${paginas.length} · hoteles con foto real: ${clavesFichaProveedor().length}`);
console.log(fallas.length ? fallas.slice(0, 20).join("\n") : "Sin fallas");
if (fallas.length) process.exit(1);
