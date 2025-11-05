import React from "react";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-3xl font-semibold text-center text-slate-800 mb-2">
          Bienvenido al Sistema de Digitalización
        </h1>
        <p className="text-center text-slate-600">
          Servicio profesional de administración de información y gestión de expedientes digitales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-slate-800 text-center mb-3">Soporte Técnico</h2>
          <p className="text-center text-slate-600 mb-4">
            Si tienes dudas o sugerencias, contáctanos:
          </p>
          <div className="flex justify-center gap-3">
            <a href="mailto:demo@correo.com" className="bg-red-500 text-white px-4 py-2 rounded-lg">Correo</a>
            <a href="https://wa.me/0000000000" className="bg-green-500 text-white px-4 py-2 rounded-lg">WhatsApp</a>
            <a href="https://t.me/demo" className="bg-sky-500 text-white px-4 py-2 rounded-lg">Telegram</a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold text-slate-800 text-center mb-3">Manual de Usuario</h2>
          <p className="text-center text-slate-600 mb-4">Descarga el manual para más información</p>
          <div className="flex justify-center">
            <a href="/manual.pdf" target="_blank" className="border border-green-600 text-green-700 px-4 py-2 rounded-lg">Descargar Manual</a>
          </div>
        </div>
      </div>
    </div>
  );
}
