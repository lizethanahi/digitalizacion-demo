import { useMemo } from "react";
import Filtros from "./Filtros";

interface Poliza {
  poliza: string;
  tipo: string;
  concepto: string;
  fecha: string;
  cargos: number;
  abonos: number;
  empresa: string;
  referencia: string;
  diario: string;
}

interface Props {
  filters: Record<string, string>;
  onFilterChange: (key: string, value: string) => void;
  globalSearch: string;
}

export default function TablaPolizas({
  filters,
  onFilterChange,
  globalSearch,
}: Props) {
  // Datos de ejemplo
  const data: Poliza[] = useMemo(
    () => [
      {
        poliza: "001",
        tipo: "Ingreso",
        concepto: "Pago servicio",
        fecha: "2024-11-01",
        cargos: 1000,
        abonos: 0,
        empresa: "Salud Jalisco",
        referencia: "REF123",
        diario: "General",
      },
      {
        poliza: "002",
        tipo: "Egreso",
        concepto: "Compra insumos",
        fecha: "2024-11-02",
        cargos: 0,
        abonos: 500,
        empresa: "Hospital Civil",
        referencia: "REF456",
        diario: "Caja",
      },
      {
        poliza: "003",
        tipo: "Ingreso",
        concepto: "Venta medicamentos",
        fecha: "2024-11-03",
        cargos: 1500,
        abonos: 0,
        empresa: "IMSS",
        referencia: "REF789",
        diario: "General",
      },
    ],
    []
  );

  // Obtener valores para filtros
  const uniqueValues = useMemo(() => {
    const values: Record<string, string[]> = {};
    Object.keys(data[0]).forEach((key) => {
      const set = new Set(
        data.map((d) => d[key as keyof Poliza]?.toString() || "")
      );
      values[key] = Array.from(set);
    });
    return values;
  }, [data]);

  // Filtra datos según búsqueda y filtros
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      const matchesGlobal = Object.values(row)
        .join(" ")
        .toLowerCase()
        .includes(globalSearch.toLowerCase());

      const matchesFilters = Object.entries(filters).every(([key, value]) => {
        if (!value) return true;
        const cellValue = row[key as keyof Poliza];
        return cellValue?.toString().toLowerCase() === value.toLowerCase();
      });

      return matchesGlobal && matchesFilters;
    });
  }, [data, filters, globalSearch]);

  return (
    <div>
      {/* Filtros */}
      <Filtros filters={filters} onChange={onFilterChange} options={uniqueValues} />

      {/* Tabla de expedientes */}
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="bg-gray-100 text-gray-700 text-left">
              {[
                "#",
                "Póliza",
                "Tipo",
                "Concepto",
                "Fecha",
                "Cargos",
                "Abonos",
                "Empresa",
                "Referencia",
                "Diario",
              ].map((header) => (
                <th key={header} className="px-4 py-2 border-b">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-2 border-b">{i + 1}</td>
                <td className="px-4 py-2 border-b">{row.poliza}</td>
                <td className="px-4 py-2 border-b">{row.tipo}</td>
                <td className="px-4 py-2 border-b">{row.concepto}</td>
                <td className="px-4 py-2 border-b">{row.fecha}</td>
                <td className="px-4 py-2 border-b">{row.cargos}</td>
                <td className="px-4 py-2 border-b">{row.abonos}</td>
                <td className="px-4 py-2 border-b">{row.empresa}</td>
                <td className="px-4 py-2 border-b">{row.referencia}</td>
                <td className="px-4 py-2 border-b">{row.diario}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredData.length === 0 && (
          <div className="p-4 text-center text-gray-500">
            No se encontraron resultados
          </div>
        )}
      </div>
    </div>
  );
}
