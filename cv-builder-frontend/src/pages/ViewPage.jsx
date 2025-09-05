import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../utils/api";
import Swal from "sweetalert2";

function ViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [curriculo, setCurriculo] = useState(null);

  useEffect(() => {
    api.get(`/curriculos/${id}`).then((res) => setCurriculo(res.data));
  }, [id]);

  const handleDelete = () => {
    Swal.fire({
      title: "Tem certeza?",
      text: "Essa ação não poderá ser desfeita!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        api.delete(`/curriculos/${id}`).then(() => {
          Swal.fire("Excluído!", "O currículo foi removido.", "success");
          navigate("/lista");
        });
      }
    });
  };

  if (!curriculo) return <p className="text-center mt-8">Carregando...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white shadow-lg rounded-lg">
      {/* Cabeçalho */}
      <header className="border-b pb-4 mb-6">
        <h1 className="text-3xl font-bold">{curriculo.nome}</h1>
        <p className="text-gray-600">{curriculo.email}</p>
        <p className="text-gray-600">{curriculo.telefone}</p>
        <p className="text-gray-600 mt-2">
          {curriculo.rua}, {curriculo.numero} - {curriculo.bairro},{" "}
          {curriculo.cidade} - {curriculo.estado}, CEP {curriculo.cep}
        </p>
      </header>

      {/* Resumo */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b mb-2">Resumo Profissional</h2>
        <p className="text-gray-700 whitespace-pre-line">{curriculo.resumo}</p>
      </section>

      {/* Experiência */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b mb-2">Experiência Profissional</h2>
        <ul className="space-y-4">
          {curriculo.experiencias?.map((exp, i) => (
            <li key={i} className="border p-3 rounded">
              <p className="font-bold">{exp.cargo}</p>
              <p className="text-gray-600">{exp.empresa}</p>
              <p className="text-sm text-gray-500">
                {exp.inicio} - {exp.fim}
              </p>
              <p className="mt-1 text-gray-700">{exp.descricao}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Formação */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b mb-2">Formação Acadêmica</h2>
        <ul className="space-y-4">
          {curriculo.formacoes?.map((f, i) => (
            <li key={i} className="border p-3 rounded">
              <p className="font-bold">{f.curso}</p>
              <p className="text-gray-600">{f.instituicao}</p>
              <p className="text-sm text-gray-500">Ano de conclusão: {f.ano}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Idiomas */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold border-b mb-2">Idiomas</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {curriculo.idiomas?.map((idioma, i) => (
            <li key={i} className="border p-3 rounded flex justify-between">
              <span>{idioma.idioma}</span>
              <span className="text-gray-600">{idioma.nivel}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Botões */}
      <div className="flex justify-end gap-4">
        <Link
          to={`/novo?id=${id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded shadow hover:bg-yellow-600"
        >
          Editar
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded shadow hover:bg-red-700"
        >
          Excluir
        </button>
      </div>
    </div>
  );
}

export default ViewPage;
