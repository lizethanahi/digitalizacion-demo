import { useState } from "react";
import { FaBars, FaHome, FaFolderOpen, FaCalculator } from "react-icons/fa";
import type { Page } from "../App";
import mujerImg from "../img/Mujer.png";

interface SidebarProps {
  setPage: (page: Page) => void;
}

export default function Sidebar({ setPage }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={`bg-blue-950 text-gray-100 flex flex-col justify-between transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      } h-screen fixed md:relative shadow-lg`}
    >
      <div>
        {/* Header with toggle */}
        <div className="flex items-center justify-between p-4 border-b border-blue-900">
          {!isCollapsed && (
            <h1 className="text-lg font-semibold tracking-wide text-blue-100">
              Mi Portafolio
            </h1>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-blue-200 hover:text-white transition"
          >
            <FaBars size={22} />
          </button>
        </div>

        {/* User Info */}
        <div className="flex items-center gap-3 p-4 border-b border-blue-900">
          <img
            src={mujerImg}
            alt="User"
            className="w-12 h-12 rounded-full border-2 border-blue-400"
          />
          {!isCollapsed && (
            <div>
              <p className="font-medium text-white">Lizeth León</p>
              <p className="text-sm text-blue-300">Auxiliar de Sistemas</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex flex-col mt-4 space-y-1">
          <button
            onClick={() => setPage("home")}
            className="flex items-center gap-3 px-4 py-3 hover:bg-blue-900 transition"
          >
            <FaHome size={20} />
            {!isCollapsed && <span>Inicio</span>}
          </button>

          <button
            onClick={() => setPage("digitalizacion")}
            className="flex items-center gap-3 px-4 py-3 hover:bg-blue-900 transition"
          >
            <FaFolderOpen size={20} />
            {!isCollapsed && <span>Digitalización</span>}
          </button>

          <button
            onClick={() => setPage("contabilidad")}
            className="flex items-center gap-3 px-4 py-3 hover:bg-blue-900 transition"
          >
            <FaCalculator size={20} />
            {!isCollapsed && <span>Contabilidad</span>}
          </button>
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-blue-900 text-sm text-center text-blue-300">
        {!isCollapsed ? "© 2025 Lizeth León" : "©"}
      </div>
    </div>
  );
}
