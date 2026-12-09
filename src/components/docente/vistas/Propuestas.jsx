"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/botones/Button";
import Ico from "@/components/register/Ico";
import { Etiqueta } from "@/components/master/ui/Tarjetas";
import ModalCurso from "@/components/master/vistas/ModalCurso";
import { moneda, fechaCorta } from "@/components/master/datos/estadisticas";
import { ESTADOS_REVISION, TONO_REVISION } from "../datos/datosDocente";

// Propuesta de actividades (RF-07): el docente envía un curso o evento y la coordinación lo aprueba o rechaza.
export default function Propuestas({ propuestas, setPropuestas, yo, avisar }) {
  const [modal, setModal] = useState(false);

  function enviar(c) {
    setPropuestas((prev) => [{ ...c, id: Math.max(0, ...prev.map((p) => p.id)) + 1, revision: "revision", motivo: "" }, ...prev]);
    setModal(false);
    avisar(`Propuesta "${c.titulo}" enviada a revisión`);
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Propuestas de actividades"
        subtitulo="Propón un curso o evento con su cronograma, cupo y modalidad. La coordinación lo revisará antes de publicarlo."
        chips={[{ valor: propuestas.length, etiqueta: "Enviadas" }, { valor: propuestas.filter((p) => p.revision === "aprobada").length, etiqueta: "Aprobadas" }]}
      >
        <Button onClick={() => setModal(true)} className="mt-6 flex items-center gap-2 !bg-unievents-gold !text-unievents-dark hover:brightness-110">
          <Ico nombre="plus" className="w-5 h-5" /> Nueva propuesta
        </Button>
      </PageHero>

      <section className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                <th className="px-6 py-4">Actividad</th>
                <th className="py-4 pr-6">Inicio</th>
                <th className="py-4 pr-6">Modalidad</th>
                <th className="py-4 pr-6">Cupos</th>
                <th className="py-4 pr-6">Precio</th>
                <th className="px-6 py-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {propuestas.map((p) => (
                <tr key={p.id} className="hover:bg-teal-50/40 transition-colors align-top">
                  <td className="px-6 py-3">
                    <p className="font-bold text-unievents-dark">{p.titulo}</p>
                    <p className="text-xs font-medium text-gray-400">{p.categoria}</p>
                    {p.revision === "rechazada" && p.motivo && <p className="mt-1 text-xs font-semibold text-rose-700">Motivo: {p.motivo}</p>}
                  </td>
                  <td className="py-3 pr-6 font-medium text-gray-500 whitespace-nowrap">{fechaCorta(p.inicio)}<span className="block text-xs text-gray-400">{p.horario}</span></td>
                  <td className="py-3 pr-6 font-medium text-gray-600">{p.modalidad}</td>
                  <td className="py-3 pr-6 font-semibold text-gray-600">{p.cupos}</td>
                  <td className="py-3 pr-6 font-semibold text-gray-600">{p.precio ? moneda(p.precio) : "Gratis"}</td>
                  <td className="px-6 py-3"><Etiqueta tono={TONO_REVISION[p.revision]}>{ESTADOS_REVISION[p.revision]}</Etiqueta></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {modal && <ModalCurso docentes={[yo]} onCrear={enviar} onCerrar={() => setModal(false)} />}
    </div>
  );
}
