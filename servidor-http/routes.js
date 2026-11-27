const {
  getProdutos,
  createProduto,
  updateProduto,
  deleteProduto,
} = require("./controllers/produtosControler");

function handleRequest(request, response) {
  response.setHeader("Content-Type", "application/json");
  const routeKey = `${request.method} ${request.url}`;

  switch (true) {
    case routeKey === "GET /api/produtos":
      getProdutos(request, response); //Listar produtos
      break;
    case routeKey === "POST /api/produtos":
      createProduto(request, response); // Criar produtos
      break;
    case request.url.startsWith("/api/produtos") && request.method === "PUT":
      updateProduto(request, response); //Atualizar produtos
      break;
    case request.url.startsWith("/api/produtos") && request.method === "DELETE":
      deleteProduto(request, response); //Deletar produtos
      break;

    default:
      response.statusCode = 404;
      response.end(JSON.stringify({ message: "Rota não encontrada" })); //Responde com 404 para rotas não encontradas
      break;
  }
}

module.exports = { handleRequest };
