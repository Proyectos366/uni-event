"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/botones/Button";
import InputEmail from "@/components/input/types/InputEmail";
import InputPassword from "@/components/input/types/InputPassword";
import ImagoTipo from "@/components/login/ImagoTipo";
import PanelMarca from "@/components/login/PanelMarca";
import RequisitosClave from "@/components/register/RequisitosClave";
import Ico from "@/components/register/Ico";
import { emailRegex } from "@/utils/regex/correoRegex";
import { claveRegex } from "@/utils/regex/claveRegex";

const AVISO = "Vista de demostración: el servidor aún no envía correos ni cambia contraseñas.";

function Aviso() {
  return <p className="mt-6 rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-xs font-semibold text-amber-800">{AVISO}</p>;
}

function Error({ children }) {
  return <p role="alert" className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">{children}</p>;
}

function Exito({ titulo, children }) {
  return (
    <div role="status" className="text-center space-y-3">
      <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600"><Ico nombre="check" className="w-8 h-8" /></span>
      <h2 className="text-2xl font-black text-unievents-dark">{titulo}</h2>
      <p className="text-gray-500">{children}</p>
    </div>
  );
}

// Solicitud del enlace de recuperación: pide el correo y confirma el envío.
function Solicitar() {
  const [correo, setCorreo] = useState("");
  const [error, setError] = useState("");
  const [enviado, setEnviado] = useState(false);

  function enviar(e) {
    e.preventDefault();
    if (!emailRegex.test(correo.trim())) return setError("Ingresa un correo válido");
    setError("");
    setEnviado(true); // Simulado: sin endpoint todavía
  }

  if (enviado) {
    return (
      <>
        <Exito titulo="Revisa tu correo">
          Si <strong className="text-unievents-dark">{correo.trim()}</strong> está registrado, te enviaremos un enlace para crear una nueva contraseña. Puede tardar unos minutos.
        </Exito>
        <button type="button" onClick={() => setEnviado(false)} className="mt-6 w-full text-sm font-bold text-unievents-teal hover:underline cursor-pointer">Usar otro correo</button>
        <Aviso />
      </>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-black text-unievents-dark text-center">Recupera tu contraseña</h1>
      <p className="text-gray-500 text-center mt-2 mb-8">Escribe tu correo y te enviaremos un enlace para restablecerla</p>
      <form onSubmit={enviar} noValidate className="space-y-5">
        <InputEmail value={correo} onChange={(e) => { setCorreo(e.target.value); setError(""); }} required />
        {error && <Error>{error}</Error>}
        <Button type="submit" className="w-full !py-3.5 shadow-lg shadow-teal-200">Enviar enlace de recuperación</Button>
      </form>
      <Aviso />
    </>
  );
}

// Nueva contraseña (destino del enlace del correo): clave con los mismos requisitos del registro.
function Restablecer() {
  const [clave, setClave] = useState({ nueva: "", repetir: "" });
  const [error, setError] = useState("");
  const [listo, setListo] = useState(false);

  const cambiar = (e) => { setClave({ ...clave, [e.target.name]: e.target.value }); setError(""); };

  function enviar(e) {
    e.preventDefault();
    if (!claveRegex.test(clave.nueva)) return setError("La contraseña no cumple los requisitos");
    if (clave.nueva !== clave.repetir) return setError("Las contraseñas no coinciden");
    setListo(true); // Simulado: sin endpoint todavía
  }

  if (listo) {
    return (
      <>
        <Exito titulo="Contraseña actualizada">Ya puedes iniciar sesión con tu nueva contraseña.</Exito>
        <Link href="/login" className="mt-6 block w-full rounded-full bg-unievents-teal py-3.5 text-center font-bold text-white shadow-lg shadow-teal-200 hover:bg-unievents-dark transition-colors">Ir a iniciar sesión</Link>
        <Aviso />
      </>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-black text-unievents-dark text-center">Nueva contraseña</h1>
      <p className="text-gray-500 text-center mt-2 mb-8">Elige una contraseña segura para tu cuenta</p>
      <form onSubmit={enviar} noValidate className="space-y-5">
        <InputPassword name="nueva" label="Nueva contraseña" value={clave.nueva} onChange={cambiar} required />
        <RequisitosClave clave={clave.nueva} />
        <InputPassword name="repetir" label="Repite la contraseña" value={clave.repetir} onChange={cambiar} required />
        {error && <Error>{error}</Error>}
        <Button type="submit" className="w-full !py-3.5 shadow-lg shadow-teal-200">Guardar contraseña</Button>
      </form>
      <Aviso />
    </>
  );
}

// Pantalla completa (como login y registro). modo: "solicitar" | "restablecer".
export default function RecuperarClave({ modo = "solicitar" }) {
  return (
    <div className="grid lg:grid-cols-2 min-h-[calc(100vh-55px)]">
      <PanelMarca
        titulo="Recupera el acceso"
        texto="Restablece tu contraseña en pocos pasos y vuelve a tus cursos y certificados."
        puntos={["Escribe el correo de tu cuenta", "Abre el enlace que te enviaremos", "Crea una contraseña nueva"]}
      />
      <main className="flex items-center justify-center px-6 py-16 bg-unievents-bg">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-10">
          <ImagoTipo />
          {modo === "restablecer" ? <Restablecer /> : <Solicitar />}
          <p className="mt-8 text-center text-sm text-gray-500">
            <Link href="/login" className="text-unievents-teal font-bold hover:underline">Volver al inicio de sesión</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
