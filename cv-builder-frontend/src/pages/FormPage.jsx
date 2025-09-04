import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Swal from "sweetalert2";
import { IMaskInput } from "react-imask";
import { api } from "../utils/api";
import { useNavigate } from "react-router-dom";

// Esquema mínimo de validação
const schema = yup.object({
  nomeCompleto: yup.string().required("Nome é obrigatório").min(3, "Mínimo 3 caracteres"),
  email: yup.string().required("E-mail é obrigatório").email("E-mail inválido"),
  telefone: yup.string().required("Telefone é obrigatório"),
  endereco: yup.object({
    cep: yup.string().required("CEP é obrigatório"),
    rua: yup.string().required("Rua é obrigatória"),
    numero: yup.string().required("Número é obrigatório"),
    bairro: yup.string().required("Bairro é obrigatório"),
    cidade: yup.string().required("Cidade é obrigatória"),
    estado: yup.string().required("Estado é obrigatório"),
  }),
  resumo: yup.string().max(1000, "Máximo de 1000 caracteres"),
  experiencias: yup.array().of(
    yup.object({
      cargo: yup.string().required("Cargo é obrigatório"),
      empresa: yup.string().required("Empresa é obrigatória"),
      inicio: yup.string().required("Início é obrigatório"),
      fim: yup.string().nullable(),
      descricao: yup.string().nullable(),
    })
  ),
  formacoes: yup.array().of(
    yup.object({
      curso: yup.string().required("Curso é obrigatório"),
      instituicao: yup.string().required("Instituição é obrigatória"),
      anoConclusao: yup.string().required("Ano é obrigatório"),
    })
  ),
  idiomas: yup.array().of(
    yup.object({
      idioma: yup.string().required("Idioma é obrigatório"),
      nivel: yup.string().required("Nível é obrigatório"),
    })
  ),
});

export default function FormPage() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      nomeCompleto: "",
      email: "",
      telefone: "",
      endereco: { cep: "", rua: "", numero: "", bairro: "", cidade: "", estado: "" },
      resumo: "",
      experiencias: [{ cargo: "", empresa: "", inicio: "", fim: "", descricao: "" }],
      formacoes: [{ curso: "", instituicao: "", anoConclusao: "" }],
      idiomas: [{ idioma: "", nivel: "" }],
    },
  });

  const expArray = useFieldArray({ control, name: "experiencias" });
  const formArray = useFieldArray({ control, name: "formacoes" });
  const langArray = useFieldArray({ control, name: "idiomas" });

  // submit
  const onSubmit = async (data) => {
    try {
      const resp = await api.post("/curriculos", data);
      await Swal.fire({
        icon: "success",
        title: "Currículo salvo!",
        text: "Seu currículo foi cadastrado com sucesso.",
        confirmButtonText: "Ver currículo",
      });
      navigate(`/curriculo/${resp.data.id}`);
      reset();
    } catch (err) {
      const msg = err?.response?.data?.error || "Erro ao salvar currículo";
      Swal.fire({ icon: "error", title: "Ops!", text: msg });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 py-12 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl p-10 space-y-10 border border-purple-100"
      >
        <h2 className="text-4xl font-extrabold text-purple-700 text-center">
          Cadastro de Currículo
        </h2>

        {/* Informações pessoais */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-600 border-b border-purple-200 pb-2">
            Informações Pessoais
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Nome completo"
                {...register("nomeCompleto")}
              />
              <p className="text-red-500 text-sm">{errors.nomeCompleto?.message}</p>
            </div>
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                type="email"
                placeholder="E-mail"
                {...register("email")}
              />
              <p className="text-red-500 text-sm">{errors.email?.message}</p>
            </div>
            <div>
              <IMaskInput
                mask="(00) 00000-0000"
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Telefone"
                {...register("telefone")}
                onAccept={(value) => {
                  const ev = new Event("input", { bubbles: true });
                  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call?.(
                    document.activeElement,
                    value
                  );
                  document.activeElement?.dispatchEvent(ev);
                }}
              />
              <p className="text-red-500 text-sm">{errors.telefone?.message}</p>
            </div>
            <div>
              <IMaskInput
                mask="00000-000"
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="CEP"
                {...register("endereco.cep")}
                onAccept={(value) => {
                  const ev = new Event("input", { bubbles: true });
                  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call?.(
                    document.activeElement,
                    value
                  );
                  document.activeElement?.dispatchEvent(ev);
                }}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.cep?.message}</p>
            </div>
            <div className="md:col-span-2">
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Rua"
                {...register("endereco.rua")}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.rua?.message}</p>
            </div>
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Número"
                {...register("endereco.numero")}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.numero?.message}</p>
            </div>
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Bairro"
                {...register("endereco.bairro")}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.bairro?.message}</p>
            </div>
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Cidade"
                {...register("endereco.cidade")}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.cidade?.message}</p>
            </div>
            <div>
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
                placeholder="Estado"
                {...register("endereco.estado")}
              />
              <p className="text-red-500 text-sm">{errors?.endereco?.estado?.message}</p>
            </div>
          </div>
        </section>

        {/* Resumo */}
        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-600 border-b border-purple-200 pb-2">
            Resumo Profissional
          </h3>
          <textarea
            className="border-2 border-purple-200 rounded-lg p-3 w-full h-32 focus:border-purple-500 focus:ring focus:ring-purple-200 outline-none transition"
            placeholder="Escreva um breve resumo..."
            {...register("resumo")}
          />
          <p className="text-red-500 text-sm">{errors.resumo?.message}</p>
        </section>

        {/* Experiências */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-purple-600 border-b border-purple-200 pb-2">
              Experiência Profissional
            </h3>
            <button
              type="button"
              onClick={() =>
                expArray.append({ cargo: "", empresa: "", inicio: "", fim: "", descricao: "" })
              }
              className="px-4 py-2 rounded-lg border border-purple-300 text-purple-600 hover:bg-purple-50 transition"
            >
              + Adicionar
            </button>
          </div>

          {expArray.fields.map((field, idx) => (
            <div
              key={field.id}
              className="space-y-3 border border-purple-200 rounded-xl p-5 bg-purple-50/50"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Cargo"
                  {...register(`experiencias.${idx}.cargo`)}
                />
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Empresa"
                  {...register(`experiencias.${idx}.empresa`)}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Início (MM/AAAA)"
                  {...register(`experiencias.${idx}.inicio`)}
                />
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Fim (MM/AAAA)"
                  {...register(`experiencias.${idx}.fim`)}
                />
              </div>
              <textarea
                className="border-2 border-purple-200 rounded-lg p-3 w-full h-24 focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                placeholder="Descrição das atividades"
                {...register(`experiencias.${idx}.descricao`)}
              />
              {expArray.fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => expArray.remove(idx)}
                  className="text-red-500 hover:underline text-sm"
                >
                  Remover
                </button>
              )}
            </div>
          ))}
        </section>

        {/* Formação */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-purple-600 border-b border-purple-200 pb-2">
              Formação Acadêmica
            </h3>
            <button
              type="button"
              onClick={() => formArray.append({ curso: "", instituicao: "", anoConclusao: "" })}
              className="px-4 py-2 rounded-lg border border-purple-300 text-purple-600 hover:bg-purple-50 transition"
            >
              + Adicionar
            </button>
          </div>

          {formArray.fields.map((field, idx) => (
            <div
              key={field.id}
              className="grid md:grid-cols-3 gap-4 border border-purple-200 rounded-xl p-5 bg-purple-50/50"
            >
              <div className="md:col-span-2">
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Curso"
                  {...register(`formacoes.${idx}.curso`)}
                />
              </div>
              <div>
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Ano de conclusão"
                  {...register(`formacoes.${idx}.anoConclusao`)}
                />
              </div>
              <div className="md:col-span-3">
                <input
                  className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                  placeholder="Instituição"
                  {...register(`formacoes.${idx}.instituicao`)}
                />
              </div>
            </div>
          ))}
        </section>

        {/* Idiomas */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-purple-600 border-b border-purple-200 pb-2">
              Idiomas
            </h3>
            <button
              type="button"
              onClick={() => langArray.append({ idioma: "", nivel: "" })}
              className="px-4 py-2 rounded-lg border border-purple-300 text-purple-600 hover:bg-purple-50 transition"
            >
              + Adicionar
            </button>
          </div>

          {langArray.fields.map((field, idx) => (
            <div
              key={field.id}
              className="grid md:grid-cols-2 gap-4 border border-purple-200 rounded-xl p-5 bg-purple-50/50"
            >
              <input
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                placeholder="Idioma"
                {...register(`idiomas.${idx}.idioma`)}
              />
              <select
                className="border-2 border-purple-200 rounded-lg p-3 w-full focus:border-purple-500 focus:ring focus:ring-purple-200 transition"
                {...register(`idiomas.${idx}.nivel`)}
              >
                <option value="">Nível</option>
                <option>Básico</option>
                <option>Intermediário</option>
                <option>Avançado</option>
                <option>Fluente</option>
              </select>
            </div>
          ))}
        </section>

        {/* Botões */}
        <div className="flex gap-4 justify-end pt-6 border-t border-purple-100">
          <a
            href="/"
            className="px-6 py-2 rounded-lg border border-purple-300 text-purple-600 hover:bg-purple-50 transition"
          >
            Cancelar
          </a>
          <button
            disabled={isSubmitting}
            className="px-6 py-2 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-700 shadow-md transition disabled:opacity-60"
            type="submit"
          >
            {isSubmitting ? "Salvando..." : "Salvar Currículo"}
          </button>
        </div>
      </form>
    </div>
  );
}
