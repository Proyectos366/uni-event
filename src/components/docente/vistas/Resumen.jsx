"use client";

import PageHero from "@/components/ui/PageHero";
import { Tarjeta, Kpi, Etiqueta } from "@/components/master/ui/Tarjetas";
import { calcular, entero, fechaCorta, porcentaje } from "@/components/master/datos/estadisticas";
import { ESTADOS } from "@/components/master/datos/datosEjemplo";
import { ESTADOS_REVISION, TONO_REVISION } from "../datos/datosDocente";

const BOTON_ORO = "rounded-full bg-unievents-gold px-6 py-2.5 font-bold text-unievents-dark shadow-lg hover:brightness-110 hover:-translate-y-0.5 transition cursor-pointer";
const BOTON_BORDE = "rounded-full border border-white/40 px-6 py-2.5 font-bold hover:bg-white/10 transition cursor-pointer";

// Inicio del docente: resumen de sus cursos, estudiantes y propuestas.
export default function Resumen({ cursos, propuestas, irA, nombre }) {
  const est = calcular(cursos);
  const enRevision = propuestas.filter((p) => p.revision === "revision").length;
  const proximos = cursos.filter((c) => c.estado !== "finalizado").sort((a, b) => a.inicio.localeCompare(b.inicio));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo={`Hola, ${nombre}`}
        subtitulo="Consulta tus cursos, pasa asistencia, carga las notas y propone nuevas actividades."
        chips={[{ valor: est.activos, etiqueta: "Cursos activos" }, { valor: entero(est.inscritos), etiqueta: "Estudiantes" }]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => irA("asistencia")} className={BOTON_ORO}>Pasar asistencia</button>
          <button onClick={() => irA("propuestas")} className={BOTON_BORDE}>Proponer un curso</button>
        </div>
      </PageHero>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Kpi icono="curso" etiqueta="Mis cursos" valor={est.total} detalle={`${est.activos} activos`} />
        <Kpi icono="usuarios" etiqueta="Estudiantes" valor={entero(est.inscritos)} detalle={`${porcentaje(est.ocupacion)} de ocupación`} color="cielo" />
        <Kpi icono="check" etiqueta="Asistencia promedio" valor={porcentaje(est.asistencia)} detalle="Cursos con clases dictadas" color="violeta" />
        <Kpi icono="plus" etiqueta="Propuestas en revisión" valor={enRevision} detalle={`${propuestas.length} enviadas`} color="oro" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Tarjeta titulo="Próximos cursos" subtitulo="Activos y por iniciar" acciones={<button onClick={() => irA("cursos")} className="text-sm font-bold text-unievents-teal hover:underline cursor-pointer">Ver mis cursos</button>}>
          {proximos.length === 0 ? (
            <p className="text-sm font-medium text-gray-500">No tienes cursos pendientes.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {proximos.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-bold text-unievents-dark truncate">{c.titulo}</p>
                    <p className="text-xs font-medium text-gray-400 truncate">{fechaCorta(c.inicio)} - {c.horario}</p>
                  </div>
                  <Etiqueta tono={c.estado}>{ESTADOS[c.estado]}</Etiqueta>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>

        <Tarjeta titulo="Mis propuestas" subtitulo="Actividades enviadas a la coordinación" acciones={<button onClick={() => irA("propuestas")} className="text-sm font-bold text-unievents-teal hover:underline cursor-pointer">Ver todas</button>}>
          <ul className="divide-y divide-gray-100">
            {propuestas.slice(0, 4).map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-bold text-unievents-dark truncate">{p.titulo}</p>
                  <p className="text-xs font-medium text-gray-400 truncate">{p.categoria} - {fechaCorta(p.inicio)}</p>
                </div>
                <Etiqueta tono={TONO_REVISION[p.revision]}>{ESTADOS_REVISION[p.revision]}</Etiqueta>
              </li>
            ))}
          </ul>
        </Tarjeta>
      </div>
    </div>
  );
}
