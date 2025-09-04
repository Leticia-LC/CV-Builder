import { useParams, Link } from "react-router-dom";

export default function ViewPage() {
  const { id } = useParams();

  const cv = {
    nome: "Maria Silva",
    email: "maria@email.com",
    telefone: "(11) 99999-9999",
    endereco: "Rua das Flores, 123 - Centro - SP",
    resumo:
      "Desenvolvedora Frontend com 4+ anos de experiência em React, UI/UX e acessibilidade.",
    experiencias: [
      {
        cargo: "Frontend Developer",
        empresa: "Empresa X",
        inicio: "01/2021",
        fim: "12/2023",
        descricao: "Desenvolvimento de SPA com React, Tailwind e testes.",
      },
    ],
    formacoes: [
      { curso: "Ciência da Computação", instituicao: "USP", ano: "2020" },
    ],
    idiomas: [{ idioma: "Inglês", nivel: "Avançado" }],
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-8 space-y-8">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-blue-600">{cv.nome}</h2>
          <p className="text-sm text-gray-500">Currículo #{id}</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/criar-curriculo"
            className="px-4 py-2 rounded-lg border hover:bg-gray-100 transition"
          >
            Editar (mock)
          </Link>
          <button className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition">
            Excluir (mock)
          </button>
        </div>
      </div>

      {/* Contato */}
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <p><strong>Email:</strong> {cv.email}</p>
        <p><strong>Telefone:</strong> {cv.telefone}</p>
        <p className="md:col-span-2"><strong>Endereço:</strong> {cv.endereco}</p>
      </div>

      {/* Resumo */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Resumo Profissional
        </h3>
        <p className="text-gray-700">{cv.resumo}</p>
      </section>

      {/* Experiências */}
      <section>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Experiência</h3>
        <div className="space-y-4">
          {cv.experiencias.map((e, i) => (
            <div key={i} className="border rounded-xl p-4 bg-gray-50">
              <p className="font-medium text-gray-800">
                {e.cargo} — {e.empresa}
              </p>
              <p className="text-xs text-gray-500">
                {e.inicio} — {e.fim}
              </p>
              <p className="text-gray-700 mt-2">{e.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formação + Idiomas */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Formação</h3>
          {cv.formacoes.map((f, i) => (
            <p key={i} className="text-gray-700">
              {f.curso} — {f.instituicao} ({f.ano})
            </p>
          ))}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Idiomas</h3>
          {cv.idiomas.map((l, i) => (
            <p key={i} className="text-gray-700">
              {l.idioma} — {l.nivel}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
