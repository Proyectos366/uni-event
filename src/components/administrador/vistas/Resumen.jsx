"use client";

import PageHero from "@/components/ui/PageHero";
import { Tarjeta, Kpi, Etiqueta } from "@/components/master/ui/Tarjetas";
import { calcular, moneda, entero, fechaCorta } from "@/components/master/datos/estadisticas";
import { ESTADOS } from "@/components/master/datos/datosEjemplo";

const BOTON_ORO = "rounded-full bg-unievents-gold px-6 py-2.5 font-bold text-unievents-dark shadow-lg hover:brightness-110 hover:-translate-y-0.5 transition cursor-pointer";
const BOTON_BORDE = "rounded-full border border-white/40 px-6 py-2.5 font-bold hover:bg-white/10 transition cursor-pointer";

// Inicio del administrador: lo que requiere atención hoy (pagos por validar, cursos por iniciar).
export default function Resumen({ cursos, pagos, certificados, irA, nombre }) {
  const est = calcular(cursos);
  const porValidar = pagos.filter((p) => p.estado === "pendiente");
  const ingresos = pagos.filter((p) => p.estado === "aprobada").reduce((s, p) => s + p.monto, 0);
  const proximos = cursos.filter((c) => c.estado === "pendiente").sort((a, b) => a.inicio.localeCompare(b.inicio));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <PageHero
        titulo={`Hola, ${nombre}`}
        subtitulo="Revisa los pagos por validar, controla los cursos y emite los certificados de quienes culminaron."
        chips={[{ valor: porValidar.length, etiqueta: "Por validar" }, { valor: est.activos, etiqueta: "Cursos activos" }]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => irA("pagos")} className={BOTON_ORO}>Validar pagos</button>
          <button onClick={() => irA("cursos")} className={BOTON_BORDE}>Gestionar cursos</button>
        </div>
      </PageHero>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Kpi icono="dinero" etiqueta="Pagos por validar" valor={porValidar.length} detalle={`${pagos.length} pagos registrados`} color="oro" />
        <Kpi icono="dinero" etiqueta="Ingresos validados" valor={moneda(ingresos)} detalle="Solo pagos aprobados" />
        <Kpi icono="usuarios" etiqueta="Estudiantes inscritos" valor={entero(est.inscritos)} detalle={`${est.total} cursos`} color="cielo" />
        <Kpi icono="medalla" etiqueta="Certificados emitidos" valor={Object.keys(certificados).length} detalle="En esta sesión" color="violeta" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Tarjeta
          titulo="Pagos por validar"
          subtitulo="Los más recientes primero"
          acciones={<button onClick={() => irA("pagos")} className="text-sm font-bold text-unievents-teal hover:underline cursor-pointer">Ver todos</button>}
        >
          {porValidar.length === 0 ? (
            <p className="text-sm font-medium text-gray-500">No hay pagos pendientes.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {[...porValidar].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 5).map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-bold text-unievents-dark truncate">{p.estudiante.nombre}</p>
                    <p className="text-xs font-medium text-gray-400 truncate">{p.cursoTitulo} - {fechaCorta(p.fecha)}</p>
                  </div>
                  <span className="font-black text-unievents-dark">{moneda(p.monto)}</span>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>

        <Tarjeta titulo="Próximos cursos" subtitulo="Cursos por iniciar">
          {proximos.length === 0 ? (
            <p className="text-sm font-medium text-gray-500">No hay cursos por iniciar.</p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {proximos.slice(0, 5).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-bold text-unievents-dark truncate">{c.titulo}</p>
                    <p className="text-xs font-medium text-gray-400 truncate">{fechaCorta(c.inicio)} - {c.inscritos} de {c.cupos} cupos</p>
                  </div>
                  <Etiqueta tono={c.estado}>{ESTADOS[c.estado]}</Etiqueta>
                </li>
              ))}
            </ul>
          )}
        </Tarjeta>
      </div>
    </div>
  );
}
