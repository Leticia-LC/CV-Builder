const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "..", "db.json");

function readDB() {
  const raw = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(raw);
}
function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

exports.list = (req, res) => {
  const db = readDB();
  res.json(db.curriculos);
};

exports.get = (req, res) => {
  const db = readDB();
  const item = db.curriculos.find(c => String(c.id) === String(req.params.id));
  if (!item) return res.status(404).json({ error: "Currículo não encontrado" });
  res.json(item);
};

exports.create = (req, res) => {
  const db = readDB();

  // validação mínima no backend (garante requisitos)
  const { nomeCompleto, email } = req.body || {};
  if (!nomeCompleto || !email) {
    return res.status(400).json({ error: "Nome completo e e-mail são obrigatórios" });
  }

  const novo = {
    id: Date.now(),          // id simples
    criadoEm: new Date().toISOString(),
    ...req.body
  };

  db.curriculos.push(novo);
  saveDB(db);
  res.status(201).json(novo);
};

exports.update = (req, res) => {
  const db = readDB();
  const idx = db.curriculos.findIndex(c => String(c.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Currículo não encontrado" });
  db.curriculos[idx] = { ...db.curriculos[idx], ...req.body, atualizadoEm: new Date().toISOString() };
  saveDB(db);
  res.json(db.curriculos[idx]);
};

exports.remove = (req, res) => {
  const db = readDB();
  const idx = db.curriculos.findIndex(c => String(c.id) === String(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Currículo não encontrado" });
  db.curriculos.splice(idx, 1);
  saveDB(db);
  res.json({ success: true });
};
