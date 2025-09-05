import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import api from "../utils/api";
import Swal from "sweetalert2";
import { useNavigate, useSearchParams } from "react-router-dom";

const schema = yup.object().shape({
  nome: yup.string().required("Nome é obrigatório"),
  email: yup.string().email("Email inválido").required("Email é obrigatório"),
  telefone: yup
    .string()
    .matches(/^\(\d{2}\)\s\d{5}-\d{4}$/, "Formato inválido (ex: (99) 99999-9999)")
    .required("Telefone é obrigatório"),
  resumo: yup.string().requireFd("Resumo é obrigatório"),
});

function FormPage() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id"); // pega o id se existir

  // Se for edição, carrega os dados
  useEffect(() => {
    if (id) {
      api.get(`/curriculos/${id}`).then((res) => {
        const data = res.data;
        setValue("nome", data.nome);
        setValue("email", data.email);
        setValue("telefone", data.telefone);
        setValue("resumo", data.resumo);
        setValue("experiencias", data.experiencias.join("\n"));
        setValue("formacoes", data.formacoes.join("\n"));
        setValue("idiomas", data.idiomas.join("\n"));
      });
    }
  }, [id, setValue]);

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      experiencias: data.experiencias
        ? data.experiencias.split("\n").map((e) => e.trim()).filter(Boolean)
        : [],
      formacoes: data.formacoes
        ? data.formacoes.split("\n").map((f) => f.trim()).filter(Boolean)
        : [],
      idiomas: data.idiomas
        ? data.idiomas.split("\n").map((i) => i.trim()).filter(Boolean)
        : [],
    };

    try {
      if (id) {
        await api.put(`/curriculos/${id}`, payload);
        Swal.fire("Sucesso", "Currículo atualizado com sucesso!", "success");
      } else {
        await api.post("/curriculos", payload);
        Swal.fire("Sucesso", "Currículo criado com sucesso!", "success");
      }
      navigate("/lista");
    } catch (error) {
      Swal.fire("Erro", "Ocorreu um problema ao salvar.", "error");
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">
        {id ? "Editar Currículo" : "Novo Currículo"}
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Nome */}
        <div>
          <label className="block font-semibold">Nome</label>
          <input
            {...register("nome")}
            className="w-full border rounded p-2"
            placeholder="Digite seu nome"
          />
          {errors.nome && <p className="text-red-600">{errors.nome.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold">Email</label>
          <input
            {...register("email")}
            className="w-full border rounded p-2"
            placeholder="Digite seu email"
          />
          {errors.email && <p className="text-red-600">{errors.email.message}</p>}
        </div>

        {/* Telefone */}
        <div>
          <label className="block font-semibold">Telefone</label>
          <input
            {...register("telefone")}
            className="w-full border rounded p-2"
            placeholder="(99) 99999-9999"
          />
          {errors.telefone && (
            <p className="text-red-600">{errors.telefone.message}</p>
          )}
        </div>

        {/* Resumo */}
        <div>
          <label className="block font-semibold">Resumo</label>
          <textarea
            {...register("resumo")}
            className="w-full border rounded p-2"
            placeholder="Resumo profissional..."
          />
          {errors.resumo && (
            <p className="text-red-600">{errors.resumo.message}</p>
          )}
        </div>

        {/* Experiências */}
        <div>
          <label className="block font-semibold">Experiências</label>
          <textarea
            {...register("experiencias")}
            className="w-full border rounded p-2"
            placeholder="Uma experiência por linha"
          />
        </div>

        {/* Formações */}
        <div>
          <label className="block font-semibold">Formações</label>
          <textarea
            {...register("formacoes")}
            className="w-full border rounded p-2"
            placeholder="Uma formação por linha"
          />
        </div>

        {/* Idiomas */}
        <div>
          <label className="block font-semibold">Idiomas</label>
          <textarea
            {...register("idiomas")}
            className="w-full border rounded p-2"
            placeholder="Um idioma por linha"
          />
        </div>

        {/* Botões */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => {
              reset();
              navigate("/");
            }}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {id ? "Atualizar" : "Salvar"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormPage;
