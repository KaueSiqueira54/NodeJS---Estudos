// importa o módulo HTTP
const http = require("http");

// Define a porta do servidor
const PORT = 3000;

// Cria o servidor com uma única rota
const server = http.createServer((request, response) => {
  response.setHeader("Content-Type", "text/plain");
  response.statusCode = 200;
  response.end("Bem vindo ao servidor Node.JS!");
});

// Inicia o servidor

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
