export const usuarioSelectBasico = {
  id: true,
  cedula: true,
  nombre: true,
  nombreDos: true,
  apellido: true,
  apellidoDos: true,
  f_n: true,
  genero: true,
  telefono: true,
  correo: true,
  borrado: true,
  estatus: true,
  createdAt: true,
  roles: { select: { id: true, nombre: true } },
};

export function datosBasicosUsuario(
  { cedula, correo, id } = {},
  client = prisma,
) {
  const where = {};
  if (cedula !== undefined) where.cedula = cedula;
  if (correo !== undefined) where.correo = correo;
  if (id !== undefined) where.id = id;

  if (Object.keys(where).length === 0) {
    return Promise.resolve(null); // o lanza un error
  }

  return client.usuario.findFirst({
    where,
    select: usuarioSelectBasico,
  });
}

// export function datosBasicosUsuario(cedula, client = prisma) {
//   return client.usuario.findFirst({
//     where: { cedula: cedula },
//     select: {
//       id: true,
//       cedula: true,
//       nombre: true,
//       nombreDos: true,
//       apellido: true,
//       apellidoDos: true,
//       f_n: true,
//       genero: true,
//       telefono: true,
//       correo: true,
//       borrado: true,
//       estatus: true,
//       createdAt: true,
//       roles: { select: { id: true, nombre: true } },
//     },
//   });
// }
