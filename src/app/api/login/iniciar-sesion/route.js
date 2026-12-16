/**
  @fileoverview Controlador de API para el inicio de sesión de usuarios. Este archivo maneja la
  lógica para autenticar a un usuario a través de una solicitud POST y el archivo tambien contiene
  una peticion GET para el cierre de sesion. Utiliza Prisma para la interacción con la base de datos,
  un servicio de validación para asegurar la validez de los datos, y un sistema de registro de
  eventos para la auditoría.@module
*/

import { NextResponse } from "next/server"; // Importa la respuesta para Next.js.

import { respuestasAlFront } from "@/libs/respuestasAlFront"; // Utilidad para estandarizar las respuestas de la API.
import registrarEventoSeguro from "@/libs/trigget"; // Función para registrar eventos de seguridad.
import { prisma } from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos.
import obtenerIp from "@/utils/obtenerIp"; // Utilidad para extraer la IP del cliente.
import nombreToken from "@/constants/nombreToken"; // Utilidad para obtener el nombre del token de autenticación.
import validarInicioSesion from "@/services/login/validarInicioSesion"; // Servicio para validar el inicio de sesión del usuario.

/**
  Maneja las solicitudes HTTP POST para el inicio de sesión de usuarios.
  @async
  @function POST
  @param {Request} request - Objeto de la solicitud que contiene los credenciales del usuario.
  @returns {Promise<object>} - Una respuesta HTTP en formato JSON que indica el resultado de la operación (exito o error).
*/
export async function POST(request) {
  try {
    // 1. Extrae datos de la solicitud JSON
    const { correo, clave } = await request.json();

    // 2. Valida las credenciales utilizando el servicio correspondiente
    const validaciones = await validarInicioSesion(correo, clave);

    // 3. Condición de validación fallida
    if (validaciones.status === "error") {
      await registrarEventoSeguro(request, {
        tabla: "usuario",
        accion: "INTENTO_FALLIDO_LOGIN",
        id_objeto: 0,
        id_usuario: 0,
        descripcion: "Datos invalidos para el inicio de sesion",
        datosAntes: null,
        datosDespues: validaciones,
      });

      return respuestasAlFront(
        validaciones.status,
        validaciones.message,
        {},
        400,
      );
    }

    // 4. Registra el evento de éxito
    await registrarEventoSeguro(request, {
      tabla: "usuario",
      accion: "EXITO_USUARIO_LOGIN",
      id_objeto: 0,
      id_usuario: validaciones.usuarioId,
      descripcion: "Se obtuvieron los datos de usuario para inicio de sesión",
      datosAntes: null,
      datosDespues: validaciones.datosUsuario,
    });

    // 5. Guarda la sesión activa en la base de datos
    await prisma.sesion.create({
      data: {
        usuarioId: validaciones.usuarioId,
        token: validaciones.token,
        activo: true,
        ip: String(obtenerIp(request)).split(",")[0].trim(), // Captura la IP
        device: request.headers.get("user-agent"), // Captura el dispositivo/navegador
        expiresAt: validaciones.cookie.expires,
      },
    });

    // 6. Crea una respuesta JSON con el token y redirección
    const response = NextResponse.json({
      status: "ok",
      message: "Iniciando sesión",
      token: validaciones.token,
      redirect: validaciones.redirect,
    });

    // 7. Configura la cookie con el token
    response.cookies.set(nombreToken, validaciones.token, validaciones.cookie);

    return response; // Retorna la respuesta configurada
  } catch (error) {
    // 8. Manejo de errores inesperados
    console.log(`Error interno al iniciar sesion:`, error);

    await registrarEventoSeguro(request, {
      tabla: "usuario",
      accion: "ERROR_INTERNO_LOGIN",
      id_objeto: 0,
      id_usuario: 0,
      descripcion: "Error inesperado al iniciar sesion",
      datosAntes: null,
      datosDespues: error.message,
    });

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return respuestasAlFront(
      "error",
      "Error interno al iniciar sesion",
      {},
      500,
    );
  }
}
