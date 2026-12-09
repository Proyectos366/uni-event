"use client";

import { useEffect, useState } from "react";
import SidebarMaster from "@/components/master/SidebarMaster";
import EstudiantesPorCurso from "@/components/master/vistas/EstudiantesPorCurso";
import Perfil from "@/components/master/vistas/Perfil";
import { nombreCompleto } from "@/utils/capitalizar";
import Resumen from "./vistas/Resumen";
import MisCursos from "./vistas/MisCursos";
import Propuestas from "./vistas/Propuestas";
import Asistencia from "./vistas/Asistencia";
import Notas from "./vistas/Notas";
import { misCursosDeEjemplo, PROPUESTAS_EJEMPLO } from "./datos/datosDocente";
import Ico from "@/components/register/Ico";
import ThemeToggle from "@/components/ui/ThemeToggle";

// Menú del docente (reutiliza la barra lateral del master con otros grupos).
const GRUPOS = [
  { titulo: "Panel", items: [{ id: "resumen", label: "Inicio", icono: "casa" }] },
  { titulo: "Mis cursos", items: [{ id: "cursos", label: "Mis cursos", icono: "curso" }, { id: "participantes", label: "Participantes", icono: "usuarios" }, { id: "propuestas", label: "Proponer actividad", icono: "plus" }] },
  { titulo: "Seguimiento", items: [{ id: "asistencia", label: "Asistencia", icono: "check" }, { id: "notas", label: "Notas", icono: "medalla" }] },
  { titulo: "Cuenta", items: [{ id: "perfil", label: "Mi perfil", icono: "usuario" }] },
];
const TITULOS = Object.fromEntries(GRUPOS.flatMap((g) => g.items.map((i) => [i.id, i.label])));

// Panel del docente (rol 3). Todo es de ejemplo salvo la sesión: el back aún no tiene modelos de
// cursos, asistencia ni notas (ver handover.md §6). Lo que se marque o cargue se pierde al recargar.
export default function DocenteDashboard({ perfil, onLogout }) {
  const nombre = nombreCompleto(perfil) || "Docente";
  const [tab, setTab] = useState("resumen");
  const [menuMovil, setMenuMovil] = useState(false);
  const [cursos] = useState(() => misCursosDeEjemplo(nombre));
  const [cursoId, setCursoId] = useState(cursos[0].id);
  const [propuestas, setPropuestas] = useState(PROPUESTAS_EJEMPLO);
  const [asistencia, setAsistencia] = useState({});
  const [notas, setNotas] = useState({});
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 4000);
    return () => clearTimeout(t);
  }, [aviso]);

  const ir = (destino, id) => { if (id) setCursoId(id); setTab(destino); setMenuMovil(false); };
  const primerNombre = perfil.nombre || "Docente";

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-teal-50/60 via-unievents-bg to-unievents-bg">
      <SidebarMaster grupos={GRUPOS} activeTab={tab} onTabChange={ir} onLogout={onLogout} isMobileOpen={menuMovil} onMobileClose={() => setMenuMovil(false)} />

      <div className="flex-grow flex flex-col min-w-0">
        <header className="px-5 lg:px-8 py-4 flex items-center gap-3 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-30">
          <button onClick={() => setMenuMovil(true)} aria-label="Abrir menú" className="lg:hidden text-unievents-teal p-2 rounded-xl hover:bg-teal-50 focus:outline-none transition-all cursor-pointer shrink-0">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <img src="/icons/icon.svg" alt="UniEvent" className="lg:hidden w-10 h-10 object-contain shrink-0 select-none" />

          <h2 className="text-xl lg:text-2xl font-black text-unievents-dark tracking-tight flex-grow truncate select-none">{TITULOS[tab]}</h2>

          <ThemeToggle />

          <button type="button" onClick={() => ir("perfil")} aria-label="Ir a mi perfil" className="flex items-center gap-3 rounded-full bg-white pl-1.5 pr-4 py-1.5 shadow-sm border border-gray-100 shrink-0 hover:shadow-md transition cursor-pointer text-left">
            <span className="grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-unievents-gold to-orange-500 text-white font-black select-none">{primerNombre[0]}</span>
            <div className="hidden sm:flex flex-col leading-tight select-none">
              <span className="font-extrabold text-unievents-dark text-sm">{primerNombre}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-unievents-teal">Docente</span>
            </div>
          </button>
        </header>

        <main className="flex-grow p-4 sm:p-8">
          {tab === "resumen" && <Resumen cursos={cursos} propuestas={propuestas} irA={ir} nombre={primerNombre} />}
          {tab === "cursos" && <MisCursos cursos={cursos} irA={ir} />}
          {tab === "participantes" && <EstudiantesPorCurso cursos={cursos} cursoId={cursoId} setCursoId={setCursoId} />}
          {tab === "propuestas" && <Propuestas propuestas={propuestas} setPropuestas={setPropuestas} yo={cursos[0].docente} avisar={setAviso} />}
          {tab === "asistencia" && <Asistencia cursos={cursos} cursoId={cursoId} setCursoId={setCursoId} asistencia={asistencia} setAsistencia={setAsistencia} avisar={setAviso} />}
          {tab === "notas" && <Notas cursos={cursos} cursoId={cursoId} setCursoId={setCursoId} notas={notas} setNotas={setNotas} />}
          {tab === "perfil" && <Perfil perfil={perfil} rol="Docente" />}
        </main>
      </div>

      {aviso && (
        <div role="status" className="fixed bottom-6 right-6 z-[60] flex items-center gap-3 rounded-2xl bg-unievents-dark px-5 py-3.5 text-sm font-bold text-white shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
          <span className="grid place-items-center w-7 h-7 rounded-full bg-unievents-gold text-unievents-dark"><Ico nombre="check" className="w-4 h-4" /></span>
          {aviso}
        </div>
      )}
    </div>
  );
}
