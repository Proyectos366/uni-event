import exigirSesion from "@/services/usuarios/exigirSesion";
import obtenerPerfil from "@/services/usuarios/obtenerPerfil";
import DashboardCliente from "@/components/dashboard/profesor/DashboardCliente";

export const dynamic = "force-dynamic";

export default async function DashboardProfesorView() {
  await exigirSesion([3]);
  return <DashboardCliente perfil={await obtenerPerfil()} />;
}
