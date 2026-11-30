export function todosUsuarios(correosExcluidos = [], client = prisma) {
  return client.usuario.findMany({
    where: {
      correo: {
        not: {
          in: correosExcluidos,
        },
      },
    },
    orderBy: {
      nombre: "asc",
    },
    select: {
      id: true,
      cedula: true,
      correo: true,
      nombre: true,
      apellido: true,
      borrado: true,
      createdAt: true,
      roles: {
        select: { id: true, nombre: true },
      },
    },
  });
}
