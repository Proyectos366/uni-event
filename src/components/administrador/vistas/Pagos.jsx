"use client";

import { useState } from "react";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/botones/Button";
import Ico from "@/components/register/Ico";
import Modal from "@/components/master/ui/Modal";
import { Etiqueta } from "@/components/master/ui/Tarjetas";
import { moneda, fechaCorta } from "@/components/master/datos/estadisticas";
import { ESTADOS_PAGO, TONO_PAGO } from "../datos/pagos";

const FILTROS = [["todos", "Todos"], ["pendiente", "Por validar"], ["aprobada", "Aprobadas"], ["rechazada", "Rechazadas"]];
const PAGINA = 15;

function Dato({ etiqueta, children }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{etiqueta}</p>
      <p className="font-bold text-unievents-dark">{children}</p>
    </div>
  );
}

// Revisión de un pago: comprobante, datos de la transferencia y decisión del administrador.
function ModalPago({ pago, onCerrar, onDecidir }) {
  const [motivo, setMotivo] = useState("");
  const pendiente = pago.estado === "pendiente";

  return (
    <Modal
      titulo="Revisión de pago"
      subtitulo={`${pago.estudiante.nombre} - ${pago.cursoTitulo}`}
      onCerrar={onCerrar}
      pie={
        pendiente ? (
          <>
            <Button variant="back" onClick={onCerrar}>Cancelar</Button>
            <button
              type="button"
              disabled={!motivo.trim()}
              onClick={() => onDecidir(pago, "rechazada", motivo.trim())}
              title={motivo.trim() ? "" : "Escribe el motivo del rechazo"}
              className="rounded-full bg-rose-600 px-6 py-2 font-bold text-white hover:bg-rose-700 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Rechazar
            </button>
            <Button onClick={() => onDecidir(pago, "aprobada", "")}>Aprobar pago</Button>
          </>
        ) : (
          <Button variant="back" onClick={onCerrar}>Cerrar</Button>
        )
      }
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid min-h-48 place-items-center rounded-2xl border-2 border-dashed border-teal-200 bg-teal-50/50 p-4 text-center">
          <div>
            <Ico nombre="descargar" className="mx-auto h-10 w-10 text-unievents-teal" />
            <p className="mt-2 font-bold text-unievents-dark">Comprobante adjunto</p>
            <p className="text-xs font-medium text-gray-500">Vista de ejemplo: aún no se suben archivos</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 content-start">
          <Dato etiqueta="Monto">{moneda(pago.monto)}</Dato>
          <Dato etiqueta="Fecha">{fechaCorta(pago.fecha)}</Dato>
          <Dato etiqueta="Referencia">{pago.referencia}</Dato>
          <Dato etiqueta="Banco">{pago.banco}</Dato>
          <Dato etiqueta="Cédula">V-{pago.estudiante.cedula}</Dato>
          <Dato etiqueta="Estado"><Etiqueta tono={TONO_PAGO[pago.estado]}>{ESTADOS_PAGO[pago.estado]}</Etiqueta></Dato>
        </div>
      </div>

      {pendiente ? (
        <label className="mt-6 block">
          <span className="text-sm font-bold text-unievents-dark">Motivo (obligatorio solo si rechazas)</span>
          <textarea
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            rows={3}
            placeholder="Ej.: la referencia no coincide con el monto del curso"
            className="mt-2 w-full rounded-2xl border border-gray-200 bg-white p-3 text-sm font-medium outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100 transition-all"
          />
        </label>
      ) : (
        pago.motivo && <p className="mt-6 rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-800">Motivo del rechazo: {pago.motivo}</p>
      )}
    </Modal>
  );
}

// Validación de inscripciones y pagos (RF-10): el administrador aprueba o rechaza cada comprobante.
export default function Pagos({ pagos, setPagos, avisar }) {
  const [filtro, setFiltro] = useState("pendiente");
  const [busqueda, setBusqueda] = useState("");
  const [revisando, setRevisando] = useState(null);
  const [visibles, setVisibles] = useState(PAGINA);

  const q = busqueda.trim().toLowerCase();
  const lista = pagos
    .filter((p) => filtro === "todos" || p.estado === filtro)
    .filter((p) => !q || `${p.estudiante.nombre} ${p.estudiante.cedula} ${p.referencia} ${p.cursoTitulo}`.toLowerCase().includes(q));
  const cuenta = (e) => pagos.filter((p) => p.estado === e).length;

  function decidir(pago, estado, motivo) {
    setPagos((prev) => prev.map((p) => (p.id === pago.id ? { ...p, estado, motivo } : p)));
    setRevisando(null);
    avisar(`Pago de ${pago.estudiante.nombre} ${estado === "aprobada" ? "aprobado" : "rechazado"}`);
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo="Inscripciones y pagos"
        subtitulo="Verifica cada comprobante de pago para aprobar o rechazar la inscripción del estudiante."
        chips={[{ valor: cuenta("pendiente"), etiqueta: "Por validar" }, { valor: cuenta("aprobada"), etiqueta: "Aprobadas" }, { valor: cuenta("rechazada"), etiqueta: "Rechazadas" }]}
      />

      <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-white border border-gray-100 shadow-sm p-4">
        <div className="relative flex-grow min-w-[220px] max-w-sm">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Ico nombre="buscar" /></span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => { setBusqueda(e.target.value); setVisibles(PAGINA); }}
            placeholder="Buscar por estudiante, cédula, referencia o curso"
            className="w-full rounded-full border border-gray-200 bg-white pl-12 pr-4 py-2.5 text-sm font-medium outline-none focus:border-unievents-teal focus:ring-4 focus:ring-teal-100 transition-all"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {FILTROS.map(([id, nombre]) => (
            <button
              key={id}
              onClick={() => { setFiltro(id); setVisibles(PAGINA); }}
              className={`rounded-full px-4 py-2 text-sm font-bold transition cursor-pointer ${filtro === id ? "bg-unievents-teal text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-teal-50"}`}
            >
              {nombre}
            </button>
          ))}
        </div>
      </div>

      <section className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
        {lista.length === 0 ? (
          <p className="px-6 py-12 text-center font-medium text-gray-500">No hay pagos que coincidan con el filtro.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead>
                <tr className="text-left text-xs font-bold uppercase tracking-wider text-gray-400">
                  <th className="px-6 py-4">Estudiante</th>
                  <th className="py-4 pr-6">Curso</th>
                  <th className="py-4 pr-6">Referencia</th>
                  <th className="py-4 pr-6">Monto</th>
                  <th className="py-4 pr-6">Fecha</th>
                  <th className="py-4 pr-6">Estado</th>
                  <th className="px-6 py-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {lista.slice(0, visibles).map((p) => (
                  <tr key={p.id} className="hover:bg-teal-50/40 transition-colors">
                    <td className="px-6 py-3">
                      <p className="font-bold text-unievents-dark">{p.estudiante.nombre}</p>
                      <p className="text-xs font-medium text-gray-400">V-{p.estudiante.cedula}</p>
                    </td>
                    <td className="py-3 pr-6 font-medium text-gray-600 max-w-[220px] truncate">{p.cursoTitulo}</td>
                    <td className="py-3 pr-6 font-semibold text-gray-600 whitespace-nowrap">{p.referencia}<span className="block text-xs font-medium text-gray-400">{p.banco}</span></td>
                    <td className="py-3 pr-6 font-black text-unievents-dark">{moneda(p.monto)}</td>
                    <td className="py-3 pr-6 font-medium text-gray-500 whitespace-nowrap">{fechaCorta(p.fecha)}</td>
                    <td className="py-3 pr-6"><Etiqueta tono={TONO_PAGO[p.estado]}>{ESTADOS_PAGO[p.estado]}</Etiqueta></td>
                    <td className="px-6 py-3 text-right">
                      <Button variant={p.estado === "pendiente" ? "primary" : "back"} onClick={() => setRevisando(p)} className="!py-1.5 text-sm">
                        {p.estado === "pendiente" ? "Revisar" : "Ver"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {lista.length > visibles && (
          <div className="border-t border-gray-100 p-4 text-center">
            <Button variant="back" onClick={() => setVisibles((v) => v + PAGINA)}>Mostrar más ({lista.length - visibles})</Button>
          </div>
        )}
      </section>

      {revisando && <ModalPago pago={revisando} onCerrar={() => setRevisando(null)} onDecidir={decidir} />}
    </div>
  );
}
