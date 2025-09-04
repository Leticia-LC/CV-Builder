const express = require("express");
const cors = require("cors");
const cvController = require("./controllers/cvController");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Rotas de currículos
app.get("/curriculos", cvController.list);
app.get("/curriculos/:id", cvController.get);
app.post("/curriculos", cvController.create);
app.put("/curriculos/:id", cvController.update);
app.delete("/curriculos/:id", cvController.remove);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
