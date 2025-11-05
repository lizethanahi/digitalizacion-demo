import React from "react";

export default function Digitalizacion() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h1 className="text-2xl font-semibold mb-4 text-slate-800">Digitalización</h1>
      <p className="text-slate-600 mb-4">
        Aquí se recrearán las pantallas de digitalización faltantes creadas. Este espacio es una demo de lo creado.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded">
          <h3 className="font-medium">Carga de expedientes</h3>
          <p className="text-sm text-slate-600">Componente demo para subir y validar archivos.</p>
        </div>

        <div className="p-4 border rounded">
          <h3 className="font-medium">Busqueda</h3>
          <p className="text-sm text-slate-600">Filtro y búsqueda de expedientes (simulado).</p>
        </div>
      </div>
    </div>
  );
}
