import { Link } from "react-router-dom";

export default function ListPage() {
  const curriculos = [
    { id: 1, nome: "Maria Silva", cargo: "Desenvolvedora Frontend" },
    { id: 2, nome: "João Santos", cargo: "Analista de Dados" },
    { id: 3, nome: "Ana Costa", cargo: "UX Designer" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Lista de Currículos</h1>
      <ul className="space-y-4">
        {curriculos.map((c) => (
          <li key={c.id} className="border p-4 rounded-lg shadow-sm">
            <p className="font-semibold">{c.nome}</p>
            <p className="text-gray-600">{c.cargo}</p>
            <Link
              to={`/view/${c.id}`}
              className="text-blue-500 hover:underline mt-2 inline-block"
            >
              Ver currículo
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
