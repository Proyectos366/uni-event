"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/botones/Button";
import Ico from "@/components/register/Ico";
import { Etiqueta } from "@/components/master/ui/Tarjetas";
import { estudiantesDeCurso } from "@/components/master/datos/datosEjemplo";
import { fechaCorta, porcentaje } from "@/components/master/datos/estadisticas";

const ASISTENCIA_MINIMA = 75; // % de asistencia para ser elegible

// Motivo por el que un estudiante no puede recibir certificado (vacío = elegible).
const motivoNoElegible = (e) => (e.pago === "pendiente" ? "Pago pendiente" : e.asistencia < ASISTENCIA_MINIMA ? `Asistencia menor a ${ASISTENCIA_MINIMA}%` : "");

// Emisión de certificados (RF-11): solo cursos finalizados, con pago validado y asistencia suficiente.
// `certificados` es { [idEstudiante]: { codigo, fecha } } y vive en el panel para que el inicio lo cuente.
export default function Certificados({ cursos, certificados, setCertificados, avisar }) {
  const finalizados = cursos.filter((c) => c.estado === "finalizado");
  const [cursoId, setCursoId] = useState(finalizados[0]?.id ?? null);
  const curso = finalizados.find((c) => c.id === cursoId) ?? finalizados[0];
  const estudiantes = curso ? estudiantesDeCurso(curso) : [];

  const elegibles = estudiantes.filter((e) => !motivoNoElegible(e) && !certificados[e.id]);
  const emitidos = estudiantes.filter((e) => certificados[e.id]).length;

  function emitir(lista) {
    setCertificados((prev) => {
      const siguiente = { ...prev };
      let n = Object.keys(prev).length;
      const fecha = new Date().toISOString().slice(0, 10);
      lista.forEach((e) => { n += 1; siguiente[e.id] = { codigo: `UE-${fecha.slice(0, 4)}-${String(n).padStart(4, "0")}`, fecha }; });
      return siguiente;
    });
    avisar(lista.length === 1 ? `Certificado emitido a ${lista[0].nombre}` : `${lista.length} certificados emitidos`);
  }

  if (!curso) return <p className="text-gray-500">Aún no hay cursos finalizados para certificar.</p>;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Certificados"
        subtitulo={`Emite el certificado digital de quienes culminaron el curso: pago validado y al menos ${ASISTENCIA_MINIMA}% de asistencia.`}
        chips={[{ valor: estudiantes.length, etiqueta: "Participantes" }, { valor: emitidos, etiqueta: "Emitidos" }, { valor: elegibles.length, etiqueta: "Por emitir" }]}
      />

      <section className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-gradient-to-r from-teal-50 to-white p-6">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Curso finalizado</span>
            <select
              value={curso.id}
              onChange={(e) => setCursoId(Number(e.target.value))}
              className="mt-1 block rounded-full border border-gray-200 bg-white px-4 py-2.5 text-sm font-bold text-unievents-dark outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100"
            >
              {finalizados.map((c) => <option key={c.id} value={c.id}>{c.titulo}</option>)}
            </select>
          </label>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-500">Docente: {curso.docente.nombre} - inicio {fechaCorta(curso.inicio)}</p>
            <Button onClick={() => emitir(elegibles)} disabled={!elegibles.length} className="mt-2 flex items-center gap-2 !py-2 text-sm ml-auto">
              <Ico nombre="medalla" className="w-4 h-4" /> Emitir a los elegibles ({elegibles.length})
            </Button>
          </div>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4">Estudiante</th>
                <th className="py-4 pr-6">Asistencia</th>
                <th className="py-4 pr-6">Situación</th>
                <th className="py-4 pr-6">Código de verificación</th>
                <th className="px-6 py-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {estudiantes.map((e) => {
                const cert = certificados[e.id];
                const motivo = motivoNoElegible(e);
                return (
                  <tr key={e.id} className="hover:bg-teal-50/40 transition-colors">
                    <td className="px-6 py-3">
                      <p className="font-bold text-unievents-dark">{e.nombre}</p>
                      <p className="text-xs font-medium text-gray-400">V-{e.cedula}</p>
                    </td>
                    <td className="py-3 pr-6 font-semibold text-gray-600">{porcentaje(e.asistencia)}</td>
                    <td className="py-3 pr-6">
                      {cert ? <Etiqueta tono="pagado">Emitido</Etiqueta> : motivo ? <Etiqueta tono="suspendido">{motivo}</Etiqueta> : <Etiqueta tono="pendiente">Elegible</Etiqueta>}
                    </td>
                    <td className="py-3 pr-6 font-mono text-xs font-semibold text-gray-600">{cert ? `${cert.codigo} (${fechaCorta(cert.fecha)})` : "-"}</td>
                    <td className="px-6 py-3 text-right">
                      <Button variant="back" disabled={!!cert || !!motivo} onClick={() => emitir([e])} className="!py-1.5 text-sm">Emitir</Button>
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
