const http = require("http");

const { handleRequest } = require("./routes"); // Importa as rotas configuradas
const PORT = 3000;
const server = http.createServer((request, response) => {
  handleRequest(request, response); // Redireciona todas as requisições para esta função
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
