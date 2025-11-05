interface Props {
  filters: Record<string, string>;
  onChange: (key: string, value: string) => void;
  options: Record<string, string[]>;
}

export default function Filtros({ filters, onChange, options }: Props) {
  const campos = [
    { id: "poliza", label: "Póliza" },
    { id: "tipo", label: "Tipo" },
    { id: "concepto", label: "Concepto" },
    { id: "fecha", label: "Fecha" },
    { id: "cargos", label: "Cargos" },
    { id: "abonos", label: "Abonos" },
    { id: "empresa", label: "Empresa" },
    { id: "referencia", label: "Referencia" },
    { id: "diario", label: "Diario" },
  ];

  return (
    <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-3 mb-6">
      {campos.map((campo) => (
        <div key={campo.id}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {campo.label}
          </label>
          <select
            value={filters[campo.id] || ""}
            onChange={(e) => onChange(campo.id, e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Todos</option>
            {options[campo.id]?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}
