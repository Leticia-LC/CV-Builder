import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

function LandingPage() {
  const [curriculos, setCurriculos] = useState([]);

  useEffect(() => {
    api.get("/curriculos").then((res) => {
      const ultimos = res.data.slice(-3).reverse();
      setCurriculos(ultimos);
    });
  }, []);

  return (
    <div className="text-center p-8">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao Currículo+</h1>
        <p className="text-gray-700">
          Crie, edite e visualize currículos de forma simples e rápida.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            to="/novo"
            className="bg-blue-600 text-white px-6 py-3 rounded shadow hover:bg-blue-700"
          >
            Criar Currículo
          </Link>
          <Link
            to="/lista"
            className="bg-gray-200 px-6 py-3 rounded shadow hover:bg-gray-300"
          >
            Ver Lista
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Últimos Currículos</h2>
        {curriculos.length === 0 ? (
          <p className="text-gray-600">Nenhum currículo cadastrado ainda.</p>
        ) : (
          <ul className="space-y-3">
            {curriculos.map((c) => (
              <li key={c.id} className="border p-4 rounded shadow">
                <h3 className="text-lg font-bold">{c.nome}</h3>
                <p className="text-gray-600">{c.email}</p>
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
      </section>
    </div>
  );
}

export default LandingPage;
