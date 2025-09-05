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
      <header className="border-b pb-4 mb-6">
        <h1 className="text-3xl font-bold">{curriculo.nome}</h1>
        <p className="text-gray-600">{curriculo.email}</p>
        <p className="text-gray-600">{curriculo.telefone}</p>
      </header>

      <section className="mb-4">
        <h2 className="text-xl font-semibold">Resumo</h2>
        <p className="text-gray-700">{curriculo.resumo}</p>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold">Experiências</h2>
        <ul className="list-disc list-inside">
          {curriculo.experiencias.map((exp, i) => (
            <li key={i}>{exp}</li>
          ))}
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xl font-semibold">Formações</h2>
        <ul className="list-disc list-inside">
          {curriculo.formacoes.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold">Idiomas</h2>
        <ul className="list-disc list-inside">
          {curriculo.idiomas.map((idioma, i) => (
            <li key={i}>{idioma}</li>
          ))}
        </ul>
      </section>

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
