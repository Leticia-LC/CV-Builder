const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = "./db.json";

// Função para ler o banco
const readDB = () => {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (err) {
    return { curriculos: [] };
  }
};

// Função para salvar no banco
const saveDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// 📌 GET todos os currículos
app.get("/curriculos", (req, res) => {
  const db = readDB();
  res.json(db.curriculos);
});

// 📌 GET currículo por ID
app.get("/curriculos/:id", (req, res) => {
  const db = readDB();
  const curriculo = db.curriculos.find((c) => c.id === parseInt(req.params.id));
  if (!curriculo) {
    return res.status(404).json({ message: "Currículo não encontrado" });
  }
  res.json(curriculo);
});

// 📌 POST criar currículo
app.post("/curriculos", (req, res) => {
  const db = readDB();
  const novo = { id: Date.now(), ...req.body };
  db.curriculos.push(novo);
  saveDB(db);
  res.status(201).json(novo);
});

// 📌 PUT atualizar currículo
app.put("/curriculos/:id", (req, res) => {
  const db = readDB();
  const index = db.curriculos.findIndex(
    (c) => c.id === parseInt(req.params.id)
  );
  if (index === -1) {
    return res.status(404).json({ message: "Currículo não encontrado" });
  }

  db.curriculos[index] = { ...db.curriculos[index], ...req.body };
  saveDB(db);
  res.json(db.curriculos[index]);
});

// 📌 DELETE currículo
app.delete("/curriculos/:id", (req, res) => {
  const db = readDB();
  const novaLista = db.curriculos.filter(
    (c) => c.id !== parseInt(req.params.id)
  );
  if (novaLista.length === db.curriculos.length) {
    return res.status(404).json({ message: "Currículo não encontrado" });
  }
  db.curriculos = novaLista;
  saveDB(db);
  res.json({ message: "Currículo excluído com sucesso" });
});

// 📌 Iniciar servidor
app.listen(5000, () => {
  console.log("Servidor rodando na porta 5000 🚀");
});
