import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

function LandingPage() {
  const [curriculos, setCurriculos] = useState([]);
  const [stats, setStats] = useState({ total: 0, idiomas: 0 });

  useEffect(() => {
    api.get("/curriculos").then((res) => {
      setCurriculos(res.data);

      const total = res.data.length;
      const idiomas = res.data.reduce((acc, cv) => acc + (cv.idiomas?.length || 0), 0);
      setStats({ total, idiomas });
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Bem-vindo ao Currículo+</h1>

      {/* Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-600 text-white p-4 rounded shadow">
          <h2 className="font-bold">Total de Currículos</h2>
          <p className="text-xl">{stats.total}</p>
        </div>
        <div className="bg-green-600 text-white p-4 rounded shadow">
          <h2 className="font-bold">Idiomas cadastrados</h2>
          <p className="text-xl">{stats.idiomas}</p>
        </div>
        <div className="bg-purple-600 text-white p-4 rounded shadow">
          <h2 className="font-bold">Último currículo</h2>
          <p className="text-xl">{curriculos.at(-1)?.nome || "Nenhum"}</p>
        </div>
      </div>

      {/* Botões */}
      <div className="flex gap-4 mb-6">
        <Link to="/novo" className="bg-blue-500 text-white px-4 py-2 rounded shadow">
          Criar Currículo
        </Link>
        <Link to="/lista" className="bg-gray-500 text-white px-4 py-2 rounded shadow">
          Ver Lista
        </Link>
      </div>

      {/* Últimos currículos */}
      <h2 className="font-bold text-xl mb-2">Últimos currículos</h2>
      <ul className="space-y-2">
        {curriculos.slice(-3).map((cv) => (
          <li key={cv.id} className="border p-2 rounded">
            {cv.nome} - {cv.cargo || "Sem cargo informado"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LandingPage;
