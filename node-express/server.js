const express = require("express");
const app = express();
const PORT = 3000;

let produtosArray = ["Arroz", "Feijão", "Macarrão"];

// Middleware para verificar autenticação
const checkAuth = (request, response, next) => {
  const autenticado = true;

  if (autenticado) {
    next(); // Usuário autenticado, continua para o próximo middleware ou rota
  } else {
    response.status(401).send("Acesso negado"); // Usuário não autenticado, responde com 401
    // response.status(401).json({ mensagem: "Acesso negado!" });
  }
};

// Rota GET para listar os produtos e middleware para verificar autenticação
app.get("/produtos", checkAuth, (request, response) => {
  response.json({
    mensagem: "Listando todos os produtos",
    produtos: produtosArray,
  });
});

// Rota POST para criar um novo produto
app.post("/produtos", (request, response) => {
  response.json({
    mensagem: "Criando um novo produto",
    produto: { id: Date.now(), nome: "Produto novo" },
  });
});

// Rota PUT para atualizar um produto por ID
app.put("/produtos/:id", (request, response) => {
  const { id } = request.params;
  response.json({
    mensagem: "Atualizando produto",
    produto: { id: id, nome: "Produto Atualizado" },
  });
});

// Rota DELETE para excluir um produto por ID
app.delete("/produtos/:id", (request, response) => {
  const { id } = request.params;
  response.json({ mensagem: "Excluindo produto", produtoID: id });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
