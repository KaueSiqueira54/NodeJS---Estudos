const express = require("express");
const morgan = require("morgan");
const app = express();
const PORT = 3000;

// Middleware para verificar autenticação
const checkAuth = (req, res, next) => {
  const autenticado = true; // Altere para `false` para simular um usuário não autenticado
  if (autenticado) {
    next(); // Usuário autenticado, continua para o próximo middleware ou rota
  } else {
    res.status(401).json({ message: "Acesso negado" }); // Usuário não autenticado, responde com erro 401 em JSON
  }
};

// Express - json
app.use(express.json()); // Processa JSON em requisições
app.use(express.urlencoded({ extended: true })); // Processa dados de formulário
app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;
  res.json({ message: `Usuário ${nome} com email ${email} criado!` });
});

// Morgan - logs de todas as requisições
app.use(morgan("dev"));

// Middleware de log para todas as requisições
// app.use((req, res, next) => {
//   console.log(`${req.method} - ${req.url}`);
//   next(); // Passa para o próximo middleware ou rota
// });

// Rota para a página inicial
app.get("/", (req, res) => {
  res.json({ message: "Página inicial" });
});

// Rota para a página "sobre"
app.get("/sobre", (req, res) => {
  res.json({ message: "Página sobre" });
});

// Inicia o servidor e faz com que ele escute na porta definida
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
