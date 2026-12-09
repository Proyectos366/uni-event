// Datos de ejemplo del panel del administrador: pagos de inscripción por validar.
// El back aún no tiene modelos de inscripción ni pago; cuando existan, esta función se reemplaza
// por una llamada a la API con la misma forma de objetos. Es determinista (sin Math.random).
import { estudiantesDeCurso } from "@/components/master/datos/datosEjemplo";

export const BANCOS = ["Banesco", "Mercantil", "Provincial", "Banco de Venezuela", "Pago móvil"];
export const ESTADOS_PAGO = { pendiente: "Por validar", aprobada: "Aprobada", rechazada: "Rechazada" };
// Etiqueta de master/ui: aprobada = verde, rechazada = rojo.
export const TONO_PAGO = { pendiente: "pendiente", aprobada: "pagado", rechazada: "suspendido" };

// Un pago por cada estudiante de un curso con arancel (máximo 12 por curso para el ejemplo).
export function pagosDeEjemplo(cursos) {
  return cursos
    .filter((c) => c.precio > 0)
    .flatMap((c) =>
      estudiantesDeCurso(c)
        .slice(0, 12)
        .map((e, i) => ({
          id: `p-${e.id}`,
          estudiante: { nombre: e.nombre, cedula: e.cedula, correo: e.correo },
          cursoId: c.id,
          cursoTitulo: c.titulo,
          monto: c.precio,
          referencia: String(10000000 + ((c.id * 7919 + i * 104729) % 89999999)),
          banco: BANCOS[(c.id + i) % BANCOS.length],
          fecha: e.inscripcion,
          estado: i % 6 === 0 ? "pendiente" : i % 9 === 4 ? "rechazada" : "aprobada",
          motivo: i % 9 === 4 && i % 6 !== 0 ? "La referencia no coincide con el monto del curso" : "",
        })),
    );
}
