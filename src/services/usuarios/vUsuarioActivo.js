/**
 @fileoverview Función utilitaria para validar la identidad del usuario activo
 antes de realizar operaciones que requieren autenticación.
 @module services/usuarios/validarUsuarioActivo
*/

import respuestasAlBack from "@/libs/respuestasAlBack"; // Utilidad para generar respuestas estandarizadas
import obtenerDatosUsuarioToken from "@/services/usuarios/obtenerDatosUsuarioToken"; // Función para obtener los datos del usuario activo a través del token de autenticación

/**
 Valida la identidad del usuario activo mediante el token de sesión.
 Retorna los datos básicos del usuario si la validación es exitosa.
 @async
 @function validarUsuarioActivo
 @returns {Promise<Object>} Respuesta estructurada con el resultado de la validación.
*/
export default async function vUsuarioActivo() {
  try {
    // 1. Obtener y validar los datos del usuario a través del token.
    const validaciones = await obtenerDatosUsuarioToken();

    // 2. Si el token es inválido, se retorna un error.
    if (validaciones.status === "error") {
      return respuestasAlBack(validaciones.status, validaciones.message);
    }

    // 3. Si todas las validaciones son correctas, se consolidan y retornan los datos validados.
    return respuestasAlBack("ok", "Validacion correcta", {
      id_usuario: validaciones.id_usuario,
      correo: validaciones.correo,
    });
  } catch (error) {
    // 4. Manejo de errores inesperados.
    console.log("Error interno validar usuario activo:", error);

    // Retorna una respuesta del error inesperado
    return respuestasAlBack("error", "Error interno validar usuario activo");
  }
}
