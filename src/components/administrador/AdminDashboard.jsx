"use client";

import { useEffect, useMemo, useState } from "react";
import SidebarMaster from "@/components/master/SidebarMaster";
import Cursos from "@/components/master/vistas/Cursos";
import EstudiantesPorCurso from "@/components/master/vistas/EstudiantesPorCurso";
import Estadisticas from "@/components/master/vistas/Estadisticas";
import Perfil from "@/components/master/vistas/Perfil";
import { cap } from "@/components/master/vistas/Usuarios";
import { CURSOS_EJEMPLO, DOCENTES_EJEMPLO } from "@/components/master/datos/datosEjemplo";
import Resumen from "./vistas/Resumen";
import Pagos from "./vistas/Pagos";
import Certificados from "./vistas/Certificados";
import { pagosDeEjemplo } from "./datos/pagos";
import Ico from "@/components/register/Ico";
import ThemeToggle from "@/components/ui/ThemeToggle";

// Menú del administrador (reutiliza la barra lateral del master con otros grupos).
const GRUPOS = [
  { titulo: "Panel", items: [{ id: "resumen", label: "Inicio", icono: "casa" }, { id: "reportes", label: "Reportes", icono: "grafico" }] },
  { titulo: "Gestión académica", items: [{ id: "cursos", label: "Cursos y eventos", icono: "curso" }, { id: "participantes", label: "Participantes", icono: "usuarios" }] },
  { titulo: "Pagos y certificación", items: [{ id: "pagos", label: "Inscripciones y pagos", icono: "dinero" }, { id: "certificados", label: "Certificados", icono: "medalla" }] },
  { titulo: "Cuenta", items: [{ id: "perfil", label: "Mi perfil", icono: "usuario" }] },
];
const TITULOS = Object.fromEntries(GRUPOS.flatMap((g) => g.items.map((i) => [i.id, i.label])));

// Panel del administrador (rol 2). Todo es de ejemplo salvo la sesión y la lista de docentes:
// el back aún no tiene modelos de cursos, pagos ni certificados (ver handover.md §6).
export default function AdminDashboard({ perfil, onLogout }) {
  const [tab, setTab] = useState("resumen");
  const [menuMovil, setMenuMovil] = useState(false);
  const [cursos, setCursos] = useState(CURSOS_EJEMPLO);
  const [cursoId, setCursoId] = useState(CURSOS_EJEMPLO[0].id);
  const [pagos, setPagos] = useState(() => pagosDeEjemplo(CURSOS_EJEMPLO));
  const [certificados, setCertificados] = useState({});
  const [profesores, setProfesores] = useState([]);
  const [aviso, setAviso] = useState("");

  // Docentes reales (rol profesor); el endpoint lo permite a master y administrador.
  useEffect(() => {
    let vigente = true;
    fetch("/api/usuarios/todos-usuarios")
      .then((res) => res.json())
      .then((json) => {
        if (vigente && json.status === "ok") setProfesores(json.usuarios.filter((u) => u.roles?.nombre === "profesor").map((u) => ({ id: u.id, nombre: `${cap(u.nombre)} ${cap(u.apellido)}` })));
      })
      .catch(() => {});
    return () => { vigente = false; };
  }, []);

  useEffect(() => {
    if (!aviso) return;
    const t = setTimeout(() => setAviso(""), 4000);
    return () => clearTimeout(t);
  }, [aviso]);

  const docentes = useMemo(() => [...profesores, ...DOCENTES_EJEMPLO], [profesores]);
  const ir = (destino) => { setTab(destino); setMenuMovil(false); };
  const irAEstudiantes = (id) => { setCursoId(id); ir("participantes"); };
  const nombreVisible = cap(perfil.nombre || "Administrador");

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
            <span className="grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-unievents-gold to-orange-500 text-white font-black select-none">{nombreVisible[0]}</span>
            <div className="hidden sm:flex flex-col leading-tight select-none">
              <span className="font-extrabold text-unievents-dark text-sm">{nombreVisible}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-unievents-teal">Administrador</span>
            </div>
          </button>
        </header>

        <main className="flex-grow p-4 sm:p-8">
          {tab === "resumen" && <Resumen cursos={cursos} pagos={pagos} certificados={certificados} irA={ir} nombre={nombreVisible} />}
          {tab === "reportes" && <Estadisticas cursos={cursos} />}
          {tab === "cursos" && <Cursos cursos={cursos} setCursos={setCursos} docentes={docentes} irAEstudiantes={irAEstudiantes} avisar={setAviso} />}
          {tab === "participantes" && <EstudiantesPorCurso cursos={cursos} cursoId={cursoId} setCursoId={setCursoId} />}
          {tab === "pagos" && <Pagos pagos={pagos} setPagos={setPagos} avisar={setAviso} />}
          {tab === "certificados" && <Certificados cursos={cursos} certificados={certificados} setCertificados={setCertificados} avisar={setAviso} />}
          {tab === "perfil" && <Perfil perfil={perfil} rol="Administrador" />}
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
