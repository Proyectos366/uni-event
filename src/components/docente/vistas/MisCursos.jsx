"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Ico from "@/components/register/Ico";
import { Etiqueta } from "@/components/master/ui/Tarjetas";
import { ESTADOS } from "@/components/master/datos/datosEjemplo";
import { fechaCorta, porcentaje } from "@/components/master/datos/estadisticas";

const FILTROS = [["todos", "Todos"], ["activo", "Activos"], ["pendiente", "Por iniciar"], ["finalizado", "Finalizados"]];
const BARRA = { activo: "from-teal-400 to-unievents-dark", pendiente: "from-unievents-gold to-orange-500", finalizado: "from-slate-400 to-slate-600" };

// Cursos a cargo del docente (solo lectura: la creación y el estado los gestiona la coordinación).
export default function MisCursos({ cursos, irA }) {
  const [filtro, setFiltro] = useState("todos");
  const lista = cursos.filter((c) => filtro === "todos" || c.estado === filtro);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Mis cursos"
        subtitulo="Cursos que tienes a cargo, con su horario, cupos y asistencia."
        chips={[{ valor: cursos.length, etiqueta: "Cursos" }, { valor: cursos.filter((c) => c.estado === "activo").length, etiqueta: "Activos" }]}
      />

      <div className="inline-flex gap-1 p-1 rounded-2xl bg-white border border-gray-100 shadow-sm">
        {FILTROS.map(([id, texto]) => (
          <button
            key={id}
            onClick={() => setFiltro(id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${filtro === id ? "bg-unievents-teal text-white shadow-md shadow-teal-200" : "text-gray-500 hover:bg-teal-50 hover:text-unievents-teal"}`}
          >
            {texto}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <div className="rounded-3xl bg-white border border-gray-100 p-12 text-center text-gray-500 font-medium">No tienes cursos en este estado.</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          {lista.map((c) => (
            <article key={c.id} className="flex flex-col overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <div className={`relative h-32 overflow-hidden bg-gradient-to-br ${BARRA[c.estado]}`}>
                <div className="grid h-full place-items-center text-white/90"><Ico nombre="curso" className="w-12 h-12" /></div>
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-unievents-teal shadow-sm">{c.categoria}</span>
                <span className="absolute right-4 top-4"><Etiqueta tono={c.estado}>{ESTADOS[c.estado]}</Etiqueta></span>
              </div>
              <div className="flex flex-col flex-grow gap-4 p-6">
                <div>
                  <h4 className="text-lg font-black leading-snug text-unievents-dark">{c.titulo}</h4>
                  <p className="mt-1 text-sm text-gray-500 line-clamp-2">{c.descripcion}</p>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Inicio</dt><dd className="font-semibold text-unievents-dark">{fechaCorta(c.inicio)}</dd></div>
                  <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Horario</dt><dd className="font-semibold text-unievents-dark">{c.horario}</dd></div>
                  <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Modalidad</dt><dd className="font-semibold text-unievents-dark">{c.modalidad}</dd></div>
                  <div><dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Asistencia</dt><dd className="font-semibold text-unievents-dark">{c.asistencia ? porcentaje(c.asistencia) : "-"}</dd></div>
                </dl>
                <div>
                  <div className="mb-1.5 flex justify-between text-xs font-bold text-gray-500"><span>Cupos ocupados</span><span>{c.inscritos}/{c.cupos}</span></div>
                  <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-unievents-teal" style={{ width: `${Math.min(100, (c.inscritos / c.cupos) * 100)}%` }} />
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-4">
                  <button onClick={() => irA("participantes", c.id)} className="rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:border-unievents-teal hover:text-unievents-teal transition cursor-pointer">Participantes</button>
                  <button onClick={() => irA("asistencia", c.id)} disabled={c.estado === "pendiente"} className="rounded-full border border-gray-200 px-4 py-2 text-xs font-bold text-gray-600 hover:border-unievents-teal hover:text-unievents-teal transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">Asistencia</button>
                  <button onClick={() => irA("notas", c.id)} disabled={c.estado === "pendiente"} className="rounded-full bg-unievents-teal px-4 py-2 text-xs font-bold text-white shadow-md shadow-teal-200 hover:bg-unievents-dark transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">Notas</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
