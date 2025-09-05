import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Swal from "sweetalert2";
import api from "../utils/api";
import { useNavigate, useSearchParams } from "react-router-dom";
import IMask from "imask";

const schema = yup.object().shape({
  nome: yup.string().required("Nome é obrigatório"),
  email: yup.string().email("Email inválido").required("Email é obrigatório"),
  telefone: yup.string().matches(/^\(\d{2}\) \d{5}-\d{4}$/, "Telefone inválido").required(),
  cep: yup.string().required("CEP obrigatório"),
  rua: yup.string().required("Rua obrigatória"),
  numero: yup.string().required("Número obrigatório"),
  bairro: yup.string().required("Bairro obrigatório"),
  cidade: yup.string().required("Cidade obrigatória"),
  estado: yup.string().required("Estado obrigatório"),
  resumo: yup.string().required("Resumo é obrigatório"),
  experiencias: yup.array().of(
    yup.object().shape({
      cargo: yup.string().required("Cargo obrigatório"),
      empresa: yup.string().required("Empresa obrigatória"),
      inicio: yup.string().required("Data início obrigatória"),
      fim: yup.string().required("Data fim obrigatória"),
      descricao: yup.string().required("Descrição obrigatória"),
    })
  ),
  formacoes: yup.array().of(
    yup.object().shape({
      curso: yup.string().required("Curso obrigatório"),
      instituicao: yup.string().required("Instituição obrigatória"),
      ano: yup.string().required("Ano obrigatório"),
    })
  ),
  idiomas: yup.array().of(
    yup.object().shape({
      idioma: yup.string().required("Idioma obrigatório"),
      nivel: yup.string().required("Nível obrigatório"),
    })
  ),
});

function FormPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      experiencias: [{ cargo: "", empresa: "", inicio: "", fim: "", descricao: "" }],
      formacoes: [{ curso: "", instituicao: "", ano: "" }],
      idiomas: [{ idioma: "", nivel: "" }],
    },
  });

  // Field Arrays
  const { fields: expFields, append: addExp } = useFieldArray({ control, name: "experiencias" });
  const { fields: formFields, append: addForm } = useFieldArray({ control, name: "formacoes" });
  const { fields: idiFields, append: addIdioma } = useFieldArray({ control, name: "idiomas" });

  // Carregar dados para edição
  useEffect(() => {
    if (id) {
      api.get(`/curriculos/${id}`).then((res) => {
        reset(res.data);
      });
    }
  }, [id, reset]);

  // Máscaras (telefone e CEP)
  useEffect(() => {
    const telInput = document.getElementById("telefone");
    if (telInput) {
      IMask(telInput, { mask: "(00) 00000-0000" });
    }
    const cepInput = document.getElementById("cep");
    if (cepInput) {
      IMask(cepInput, { mask: "00000-000" });
    }
  }, []);

  // Salvar
  const onSubmit = async (data) => {
    try {
      if (id) {
        await api.put(`/curriculos/${id}`, data);
        Swal.fire("Sucesso", "Currículo atualizado!", "success");
      } else {
        await api.post("/curriculos", data);
        Swal.fire("Sucesso", "Currículo criado!", "success");
      }
      navigate("/lista");
    } catch (error) {
      Swal.fire("Erro", "Não foi possível salvar", "error");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{id ? "Editar Currículo" : "Novo Currículo"}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informações Pessoais */}
        <div className="space-y-3">
          <h2 className="font-bold text-lg">Informações Pessoais</h2>
          <input {...register("nome")} placeholder="Nome" className="input" />
          <p className="text-red-500">{errors.nome?.message}</p>

          <input {...register("email")} placeholder="Email" className="input" />
          <p className="text-red-500">{errors.email?.message}</p>

          <input id="telefone" {...register("telefone")} placeholder="Telefone" className="input" />
          <p className="text-red-500">{errors.telefone?.message}</p>

          <input id="cep" {...register("cep")} placeholder="CEP" className="input" />
          <input {...register("rua")} placeholder="Rua" className="input" />
          <input {...register("numero")} placeholder="Número" className="input" />
          <input {...register("bairro")} placeholder="Bairro" className="input" />
          <input {...register("cidade")} placeholder="Cidade" className="input" />
          <input {...register("estado")} placeholder="Estado" className="input" />
        </div>

        {/* Resumo */}
        <div>
          <h2 className="font-bold text-lg">Resumo Profissional</h2>
          <textarea {...register("resumo")} placeholder="Resumo" className="input" />
          <p className="text-red-500">{errors.resumo?.message}</p>
        </div>

        {/* Experiência */}
        <div>
          <h2 className="font-bold text-lg">Experiência Profissional</h2>
          {expFields.map((field, index) => (
            <div key={field.id} className="space-y-2 border p-2 rounded mb-2">
              <input {...register(`experiencias.${index}.cargo`)} placeholder="Cargo" className="input" />
              <input {...register(`experiencias.${index}.empresa`)} placeholder="Empresa" className="input" />
              <input {...register(`experiencias.${index}.inicio`)} placeholder="Data início" className="input" />
              <input {...register(`experiencias.${index}.fim`)} placeholder="Data fim" className="input" />
              <textarea {...register(`experiencias.${index}.descricao`)} placeholder="Descrição" className="input" />
            </div>
          ))}
          <button type="button" onClick={() => addExp({ cargo: "", empresa: "", inicio: "", fim: "", descricao: "" })} className="btn">
            + Adicionar Experiência
          </button>
        </div>

        {/* Formação */}
        <div>
          <h2 className="font-bold text-lg">Formação Acadêmica</h2>
          {formFields.map((field, index) => (
            <div key={field.id} className="space-y-2 border p-2 rounded mb-2">
              <input {...register(`formacoes.${index}.curso`)} placeholder="Curso" className="input" />
              <input {...register(`formacoes.${index}.instituicao`)} placeholder="Instituição" className="input" />
              <input {...register(`formacoes.${index}.ano`)} placeholder="Ano de conclusão" className="input" />
            </div>
          ))}
          <button type="button" onClick={() => addForm({ curso: "", instituicao: "", ano: "" })} className="btn">
            + Adicionar Formação
          </button>
        </div>

        {/* Idiomas */}
        <div>
          <h2 className="font-bold text-lg">Idiomas</h2>
          {idiFields.map((field, index) => (
            <div key={field.id} className="space-y-2 border p-2 rounded mb-2">
              <input {...register(`idiomas.${index}.idioma`)} placeholder="Idioma" className="input" />
              <input {...register(`idiomas.${index}.nivel`)} placeholder="Nível (Básico, Intermediário, Avançado)" className="input" />
            </div>
          ))}
          <button type="button" onClick={() => addIdioma({ idioma: "", nivel: "" })} className="btn">
            + Adicionar Idioma
          </button>
        </div>

        {/* Botões */}
        <div className="flex gap-4">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded shadow">
            Salvar
          </button>
          <button type="button" onClick={() => navigate("/")} className="bg-gray-500 text-white px-4 py-2 rounded shadow">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormPage;
