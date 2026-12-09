"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/botones/Button";
import { estudiantesDeCurso } from "@/components/master/datos/datosEjemplo";
import { fechaCorta } from "@/components/master/datos/estadisticas";
import { sesionesDeCurso } from "../datos/datosDocente";
import SelectorCurso from "./SelectorCurso";

// Control de asistencia (RF-08). `asistencia` es { "cursoId:sesion": { [idEstudiante]: true | false } }.
export default function Asistencia({ cursos, cursoId, setCursoId, asistencia, setAsistencia, avisar }) {
  const disponibles = cursos.filter((c) => c.estado !== "pendiente");
  const curso = disponibles.find((c) => c.id === cursoId) ?? disponibles[0];
  const [sesionId, setSesionId] = useState(0);

  if (!curso) return <p className="text-gray-500">Aún no tienes cursos iniciados para pasar asistencia.</p>;

  const estudiantes = estudiantesDeCurso(curso);
  const sesiones = sesionesDeCurso(curso);
  const clave = `${curso.id}:${sesionId}`;
  const marcas = asistencia[clave] ?? {};
  const presentes = estudiantes.filter((e) => marcas[e.id] === true).length;
  const ausentes = estudiantes.filter((e) => marcas[e.id] === false).length;

  const marcar = (id, valor) => setAsistencia((prev) => ({ ...prev, [clave]: { ...prev[clave], [id]: valor } }));
  const marcarTodos = () => {
    setAsistencia((prev) => ({ ...prev, [clave]: Object.fromEntries(estudiantes.map((e) => [e.id, true])) }));
    avisar(`Asistencia completa registrada para ${sesiones[sesionId].etiqueta}`);
  };

  const boton = (activo, tono) => `rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${activo ? tono : "border border-gray-200 text-gray-500 hover:border-unievents-teal hover:text-unievents-teal"}`;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Control de asistencia"
        subtitulo="Elige el curso y la clase, y marca quiénes asistieron."
        chips={[{ valor: presentes, etiqueta: "Presentes" }, { valor: ausentes, etiqueta: "Ausentes" }, { valor: estudiantes.length - presentes - ausentes, etiqueta: "Sin marcar" }]}
      />

      <section className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-gray-100 bg-gradient-to-r from-teal-50 to-white p-6">
          <div className="flex flex-wrap items-end gap-4">
            <SelectorCurso cursos={disponibles} valor={curso.id} onCambiar={(id) => { setCursoId(id); setSesionId(0); }} />
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Clase</span>
              <select
                value={sesionId}
                onChange={(e) => setSesionId(Number(e.target.value))}
                className="mt-1 block rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-unievents-dark outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100"
              >
                {sesiones.map((s) => <option key={s.id} value={s.id}>{s.etiqueta} - {fechaCorta(s.fecha)}</option>)}
              </select>
            </label>
          </div>
          <Button variant="back" onClick={marcarTodos} className="!py-2 text-sm">Marcar todos presentes</Button>
        </header>

        <ul className="divide-y divide-gray-100">
          {estudiantes.map((e) => (
            <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 hover:bg-teal-50/40 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-teal-400 to-unievents-dark text-sm font-black text-white">{e.nombre[0]}</span>
                <div className="min-w-0">
                  <p className="font-bold text-unievents-dark truncate">{e.nombre}</p>
                  <p className="text-xs font-medium text-gray-400">V-{e.cedula}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => marcar(e.id, true)} className={boton(marcas[e.id] === true, "bg-emerald-600 text-white shadow-md")}>Presente</button>
                <button onClick={() => marcar(e.id, false)} className={boton(marcas[e.id] === false, "bg-rose-600 text-white shadow-md")}>Ausente</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
