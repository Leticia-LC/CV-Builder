import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

function ListPage() {
  const [curriculos, setCurriculos] = useState([]);

  useEffect(() => {
    api.get("/curriculos").then((res) => setCurriculos(res.data));
  }, []);

  return (
    <div className="p-8">
      <h2 classFName="text-2xl font-bold mb-6">Lista de Currículos</h2>
      {curriculos.length === 0 ? (
        <p className="text-gray-600">Nenhum currículo encontrado.</p>
      ) : (
        <ul className="space-y-3">
          {curriculos.map((c) => (
            <li key={c.id} className="border p-4 rounded shadow flex justify-between">
              <div>
                <h3 className="font-bold">{c.nome}</h3>
                <p>{c.email}</p>
              </div>
              <Link
                to={`/curriculo/${c.id}`}
                className="text-blue-600 hover:underline"
              >
                Ver detalhes
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListPage;
