import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Digitalizacion from "./pages/Digitalizacion";
import Contabilidad from "./pages/Contabilidad";

export type Page = "home" | "digitalizacion" | "contabilidad";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const render = () => {
    if (page === "digitalizacion") return <Digitalizacion />;
    if (page === "contabilidad") return <Contabilidad />;
    return <Home />;
  };

  return (
    <div className="flex">
      <Sidebar setPage={setPage} />
      <main className="flex-1 w-full min-h-screen bg-gray-50 p-6">{render()}</main>
    </div>
  );
}
