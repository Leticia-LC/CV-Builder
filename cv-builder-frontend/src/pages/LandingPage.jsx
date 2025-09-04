import { Link } from "react-router-dom";

export default function LandingPage() {
  const ultimos = [
    { id: 3, nome: "Ana Lima", cargo: "UX Designer" },
    { id: 2, nome: "João Souza", cargo: "Analista de Dados" },
    { id: 1, nome: "Maria Silva", cargo: "Desenvolvedora Frontend" },
  ];

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="text-center py-12 md:py-16 bg-white rounded-2xl shadow-md">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600">
          Construa seu currículo com elegância
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Crie, visualize e gerencie seus currículos de forma simples, rápida e
          profissional.
        </p>
        <div className="mt-6 flex gap-4 justify-center">
          <Link
            to="/criar-curriculo"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow"
          >
            Criar meu currículo
          </Link>
          <Link
            to="/visualizar-curriculos"
            className="px-6 py-3 rounded-xl bg-gray-200 text-gray-800 hover:bg-gray-300"
          >
            Ver currículos
          </Link>
        </div>
      </section>

      {/* Estatísticas */}
      <section className="grid md:grid-cols-3 gap-6">
        {[
          { label: "Currículos cadastrados", valor: "12" },
          { label: "Última edição", valor: "hoje" },
          { label: "Média de seções", valor: "5" },
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-md text-center">
            <p className="text-sm text-gray-500">{item.label}</p>
            <p className="text-3xl font-bold mt-2 text-blue-600">{item.valor}</p>
          </div>
        ))}
      </section>

      {/* Últimos currículos */}
      <section className="bg-white rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Últimos 3 currículos
          </h2>
          <Link
            to="/visualizar-curriculos"
            className="text-blue-600 hover:underline"
          >
            Ver todos
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {ultimos.map((c) => (
            <Link
              key={c.id}
              to={`/curriculo/${c.id}`}
              className="border rounded-xl p-4 hover:shadow-lg transition"
            >
              <p className="font-semibold">{c.nome}</p>
              <p className="text-sm text-gray-600">{c.cargo}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
