"use client";

import PageHero from "@/components/ui/PageHero";
import { Etiqueta } from "@/components/master/ui/Tarjetas";
import { estudiantesDeCurso } from "@/components/master/datos/datosEjemplo";
import { NOTA_MINIMA } from "../datos/datosDocente";
import SelectorCurso from "./SelectorCurso";

// Carga de notas (escala 0-20). `notas` es { [idEstudiante]: número | "" }.
export default function Notas({ cursos, cursoId, setCursoId, notas, setNotas }) {
  const disponibles = cursos.filter((c) => c.estado !== "pendiente");
  const curso = disponibles.find((c) => c.id === cursoId) ?? disponibles[0];

  if (!curso) return <p className="text-gray-500">Aún no tienes cursos iniciados para cargar notas.</p>;

  const estudiantes = estudiantesDeCurso(curso);
  const cargadas = estudiantes.filter((e) => notas[e.id] !== undefined && notas[e.id] !== "");
  const aprobados = cargadas.filter((e) => Number(notas[e.id]) >= NOTA_MINIMA).length;
  const promedio = cargadas.length ? cargadas.reduce((s, e) => s + Number(notas[e.id]), 0) / cargadas.length : 0;

  // Acepta solo números entre 0 y 20 (con un decimal); vacío borra la nota.
  const cambiar = (id, v) => {
    if (v === "") return setNotas((p) => ({ ...p, [id]: "" }));
    const n = Number(v);
    if (Number.isNaN(n) || n < 0 || n > 20) return;
    setNotas((p) => ({ ...p, [id]: Math.round(n * 10) / 10 }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Carga de notas"
        subtitulo={`Califica a cada estudiante del 0 al 20. Se aprueba con ${NOTA_MINIMA} o más.`}
        chips={[{ valor: cargadas.length, etiqueta: "Calificados" }, { valor: aprobados, etiqueta: "Aprobados" }, { valor: promedio ? promedio.toFixed(1) : "-", etiqueta: "Promedio" }]}
      />

      <section className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        <header className="border-b border-gray-100 bg-gradient-to-r from-teal-50 to-white p-6">
          <SelectorCurso cursos={disponibles} valor={curso.id} onCambiar={setCursoId} />
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4">Estudiante</th>
                <th className="py-4 pr-6">Nota (0-20)</th>
                <th className="px-6 py-4">Resultado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {estudiantes.map((e) => {
                const nota = notas[e.id] ?? "";
                return (
                  <tr key={e.id} className="hover:bg-teal-50/40 transition-colors">
                    <td className="px-6 py-3">
                      <p className="font-bold text-unievents-dark">{e.nombre}</p>
                      <p className="text-xs font-medium text-gray-400">V-{e.cedula}</p>
                    </td>
                    <td className="py-3 pr-6">
                      <input
                        type="number"
                        min="0"
                        max="20"
                        step="0.5"
                        value={nota}
                        onChange={(ev) => cambiar(e.id, ev.target.value)}
                        aria-label={`Nota de ${e.nombre}`}
                        className="w-24 rounded-xl border border-gray-200 bg-white px-3 py-2 font-bold text-unievents-dark outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100"
                      />
                    </td>
                    <td className="px-6 py-3">
                      {nota === "" ? <span className="text-gray-400">-</span> : <Etiqueta tono={nota >= NOTA_MINIMA ? "pagado" : "suspendido"}>{nota >= NOTA_MINIMA ? "Aprobado" : "Reprobado"}</Etiqueta>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
