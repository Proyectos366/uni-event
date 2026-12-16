/**
 @fileoverview Controlador de API para consultar todos los usuarios registrados en el sistema.
 Este endpoint valida el acceso, realiza la consulta en la base de datos, excluye ciertos
 correos específicos y retorna la lista de usuarios ordenados por nombre. Utiliza Prisma como
 ORM y servicios personalizados para validación y respuesta estandarizada.
 @module api/usuarios/consultarTodosUsuarios
*/

import { prisma } from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos
import {
  respuestasAlFront,
  respuestasAlFrontBinaria,
} from "@/libs/respuestasAlFront"; // Utilidad para generar respuestas HTTP estandarizadas
import { todosUsuarios } from "@/queries/usuarios/todosUsuariosPrisma";
import validarConsultarTodosUsuarios from "@/services/usuarios/validarConsultarTodosUsuarios"; // Servicio para validar la consulta

/**
 Maneja las solicitudes HTTP GET para obtener todos los usuarios del sistema.
 Valida el contexto de la solicitud, consulta la base de datos excluyendo ciertos correos
 y retorna una respuesta estructurada con la lista de usuarios.
 @async
 @function GET
 @returns {Promise<Response>} Respuesta HTTP con la lista de usuarios o un mensaje de error.
*/

export async function GET() {
  try {
    // 1. Ejecuta la validación previa antes de consultar
    const validaciones = await validarConsultarTodosUsuarios();

    // 2. Si la validación falla, retorna una respuesta de error
    if (validaciones.status === "error") {
      return respuestasAlFront(
        validaciones.status,
        validaciones.message,
        {},
        400,
      );
    }

    // 3. Consulta todos los usuarios, excluyendo correos específicos
    const allUsuarios = await todosUsuarios(
      [validaciones.correo, "carlosjperazab@gmail.com"],
      prisma,
    );

    // 4. Verifica si se obtuvieron resultados válidos
    if (!allUsuarios) {
      return respuestasAlFront(
        "error",
        "Error, al consultar todos usuarios",
        {},
        404,
      );
    }

    // 5. Retorna la lista de usuarios en una respuesta exitosa
    return respuestasAlFront(
      "ok",
      "Usuarios encontrados",
      { usuarios: allUsuarios },
      200,
    );
  } catch (error) {
    // 6. Manejo de errores inesperados
    console.log(`Error interno, todos usuarios:`, error);

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return respuestasAlFront("error", "Error interno todos usuarios", {}, 500);
  }
}
