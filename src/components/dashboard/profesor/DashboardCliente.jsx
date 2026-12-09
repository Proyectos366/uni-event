"use client";

import { useRouter } from "next/navigation";
import DocenteDashboard from "@/components/docente/DocenteDashboard";

export default function DashboardCliente({ perfil }) {
  const router = useRouter();

  async function cerrarSesion() {
    await fetch("/api/login/cerrar-sesion"); // GET: borra la cookie
    router.push("/login");
  }

  return <DocenteDashboard perfil={perfil} onLogout={cerrarSesion} />;
}
