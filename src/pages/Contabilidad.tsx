import { useState } from "react";
import {
  FaFileInvoice,
  FaFileCirclePlus,
  FaFileZipper,
  FaFilter,
  FaFilterCircleXmark,
  FaMagnifyingGlass,
} from "react-icons/fa6";
import TablaPolizas from "../components/contabilidad/TablaPolizas";
import Filtros from "../components/contabilidad/Filtros";
import ModalGenerarFolio from "../components/ModalGenerarFolio";

export default function Contabilidad() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [globalSearch, setGlobalSearch] = useState("");
  const [showModal, setShowModal] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-6 md:ml-0 w-full">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">
        Pólizas Servicio Salud Jalisco
      </h1>

      {/* Botones de acciones */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition"
        >
          <FaFileInvoice /> Generar Folios
        </button>
        <button
          onClick={() => setShowModal("asignar")}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition"
        >
          <FaFileCirclePlus /> Asignar Folios
        </button>
        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg transition">
          <FaFileZipper /> Descargar Soporte
        </button>
        <button
          onClick={() => setShowModal("filtro")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition"
        >
          <FaFilter /> Filtro Cuentas
        </button>
        <button
          className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg transition"
        >
          <FaFilterCircleXmark />
        </button>
      </div>

      {/* Campo de búsqueda */}
      <div className="flex items-center gap-3 mb-6">
        <FaMagnifyingGlass className="text-gray-500" />
        <input
          type="text"
          placeholder="Buscar en toda la tabla..."
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          className="w-full md:w-1/3 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Tabla con filtros */}
      <div className="w-full overflow-x-auto">
        <TablaPolizas
            filters={filters}
            onFilterChange={handleChange}
            globalSearch={globalSearch}
        />

        {/* Modal Generar Folio */}
        <ModalGenerarFolio
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
        />
        </div>
    </div>
  );
}
