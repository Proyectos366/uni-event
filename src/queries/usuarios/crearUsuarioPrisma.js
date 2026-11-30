export function crearUsuarioPrisma(validaciones, client = prisma) {
  return client.usuario.create({
    data: {
      cedula: validaciones.cedula,
      nombre: validaciones.nombre,
      nombreDos: validaciones.nombreDos,
      apellido: validaciones.apellido,
      apellidoDos: validaciones.apellidoDos,
      f_n: validaciones.f_n,
      genero: validaciones.genero ?? true,
      nacionalidad: validaciones.nacionalidad,
      telefono: validaciones.telefono,
      correo: validaciones.correo,
      token: validaciones.token,
      clave: validaciones.claveEncriptada,
      roles: { connect: { id: validaciones.rolId } },
    },
  });
}
