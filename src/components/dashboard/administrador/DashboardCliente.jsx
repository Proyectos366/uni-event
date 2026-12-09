"use client";

import { useRouter } from "next/navigation";
import AdminDashboard from "@/components/administrador/AdminDashboard";

export default function DashboardCliente({ perfil }) {
  const router = useRouter();

  async function cerrarSesion() {
    await fetch("/api/login/cerrar-sesion"); // GET: borra la cookie
    router.push("/login");
  }

  return <AdminDashboard perfil={perfil} onLogout={cerrarSesion} />;
}
