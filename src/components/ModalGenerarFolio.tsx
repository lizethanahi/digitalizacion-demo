import { useState } from "react";
import QRCode from "qrcode";
import jsPDF from "jspdf";

interface ModalGenerarFolioProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ModalGenerarFolio({ isOpen, onClose }: ModalGenerarFolioProps) {
  const [poliza, setPoliza] = useState("");

  if (!isOpen) return null;

  const generarPDF = async () => {
    if (!poliza.trim()) {
      alert("Por favor ingresa un número de póliza");
      return;
    }

    try {
      const data = {
        poliza,
        fecha: new Date().toLocaleDateString(),
        link: `https://tusistema.com/polizas/${poliza}`,
      };

      // Generar QR
      const qrData = await QRCode.toDataURL(JSON.stringify(data));

      // Crear PDF
      const pdf = new jsPDF();
      pdf.setFontSize(16);
      pdf.text(`Folio de Póliza: ${poliza}`, 20, 20);
      pdf.setFontSize(12);
      pdf.text(`Fecha: ${data.fecha}`, 20, 30);
      pdf.text(`Enlace: ${data.link}`, 20, 40);
      pdf.addImage(qrData, "PNG", 20, 50, 60, 60);

      pdf.save(`Poliza_${poliza}.pdf`);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Error al generar el folio");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-80">
        <h2 className="text-lg font-semibold mb-4 text-center text-gray-700">
          Generar Folio
        </h2>

        <label className="block text-sm text-gray-600 mb-1">
          Número de póliza:
        </label>
        <input
          type="text"
          value={poliza}
          onChange={(e) => setPoliza(e.target.value)}
          placeholder="Ejemplo: 001"
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm rounded-lg bg-gray-300 hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
          <button
            onClick={generarPDF}
            className="px-3 py-1.5 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Generar
          </button>
        </div>
      </div>
    </div>
  );
}
