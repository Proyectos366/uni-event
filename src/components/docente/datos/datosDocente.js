// Datos de ejemplo del panel del docente. El back aún no tiene modelos de cursos, asistencia ni notas;
// cuando existan se reemplazan por llamadas a la API (misma forma de objetos). Todo es determinista.
import { CURSOS_EJEMPLO } from "@/components/master/datos/datosEjemplo";

export const ESTADOS_REVISION = { revision: "En revisión", aprobada: "Aprobada", rechazada: "Rechazada" };
// Etiqueta de master/ui: aprobada = verde, rechazada = rojo.
export const TONO_REVISION = { revision: "pendiente", aprobada: "pagado", rechazada: "suspendido" };

export const NOTA_MINIMA = 10; // escala 0-20
export const SESIONES = 8;

// Cursos del docente con sesión: se toman algunos de ejemplo y se les pone su nombre como docente.
export function misCursosDeEjemplo(nombreDocente) {
  const yo = { id: "yo", nombre: nombreDocente };
  return [1, 3, 4, 6].map((id) => ({ ...CURSOS_EJEMPLO.find((c) => c.id === id), docente: yo }));
}

export const PROPUESTAS_EJEMPLO = [
  { id: 1, titulo: "Taller de Git y GitHub", categoria: "Tecnología", inicio: "2027-01-12", horario: "15:00 - 18:00", modalidad: "Virtual", cupos: 30, precio: 12, revision: "revision", motivo: "" },
  { id: 2, titulo: "Estadística para Ingenieros", categoria: "Ciencia", inicio: "2026-11-10", horario: "08:00 - 11:00", modalidad: "Presencial", cupos: 40, precio: 0, revision: "aprobada", motivo: "" },
  { id: 3, titulo: "Fotografía Digital Básica", categoria: "Diseño", inicio: "2026-12-14", horario: "10:00 - 12:00", modalidad: "Presencial", cupos: 20, precio: 25, revision: "rechazada", motivo: "El aula solicitada no está disponible en esas fechas" },
];

// Fechas semanales de las sesiones de un curso (7 días entre clases, a partir del inicio).
export function sesionesDeCurso(curso) {
  const base = new Date(`${curso.inicio}T00:00:00Z`);
  return Array.from({ length: SESIONES }, (_, i) => {
    const f = new Date(base.getTime() + i * 7 * 86400000);
    return { id: i, etiqueta: `Clase ${i + 1}`, fecha: f.toISOString().slice(0, 10) };
  });
}
