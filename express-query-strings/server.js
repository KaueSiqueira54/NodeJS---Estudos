const express = require("express");
const morgam = require("morgan");
const app = express();
const PORT = 3000;

app.use(morgam("dev"));

app.get("/usuarios/:id", (request, response) => {
  const { id } = request.params;
  response.json({ mensagem: `Buscando o usuário com ID: ${id}` });
});

// query strings
app.get("/produtos", (request, response) => {
  const { categoria, precoMaximo } = request.query;
  response.json({
    mensagem: "Listando produtos",
    filtros: {
      categoria: categoria || "Todas",
      precoMaximo: precoMaximo || "Sem limite",
    },
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em  http://localhost:${PORT}`);
});
