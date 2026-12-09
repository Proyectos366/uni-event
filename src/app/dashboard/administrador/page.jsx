import exigirSesion from "@/services/usuarios/exigirSesion";
import obtenerPerfil from "@/services/usuarios/obtenerPerfil";
import DashboardCliente from "@/components/dashboard/administrador/DashboardCliente";

export const dynamic = "force-dynamic";

export default async function DashboardAdministradorView() {
  await exigirSesion([2]);
  return <DashboardCliente perfil={await obtenerPerfil()} />;
}
