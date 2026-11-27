const express = require("express");
const router = express.Router();
const connection = require("../config/db");

// Rota para listar todos os usuários (READ)
router.get("/", (request, response) => {
  connection.query("SELECT * FROM usuarios", (error, results) => {
    if (error) {
      response.status(500).send("Erro ao buscar usuários");
      console.log(`Erro: ${error}`);
      return;
    }
    response.json(results);
  });
});

// Rota para adicionar um novo usuário (CREATE)
router.post("/", (request, response) => {
  const { nome, idade } = request.body;
  const sql = "INSERT INTO usuarios (nome, idade) VALUES (?, ?)";
  connection.query(sql, [nome, idade], (error, results) => {
    if (error) {
      response.status(500).send("Erro ao inserir usuário");
      console.log(`Erro: ${error}`);
      return;
    }
    response.status(201).send("Usuáro inserido com sucesso.");
  });
});

// Rota para atualizar um usuário (UPDATE)
router.put("/:id", (request, response) => {
  const { id } = request.params;
  const { nome, idade } = request.body;
  const sql = "UPDATE usuarios SET nome = ?, idade = ? WHERE id = ?";
  connection.query(sql, [nome, idade, id], (error, results) => {
    if (error) {
      response.status(500).send("Erro ao atualizar usuário");
      console.log(`Erro: ${error}`);
      return;
    }
    if (results.affectedRows === 0) {
      response.status(404).send("Usuário não encontrado.");
    } else {
      response.send("Usuário atualizado com sucesso");
    }
  });
});

// Rota para deletar um usuário (DELETE)
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM usuarios WHERE id = ?";
  connection.query(sql, [id], (err, results) => {
    if (err) {
      res.status(500).send("Erro ao deletar usuário");
      console.error("Erro:", err);
      return;
    }
    if (results.affectedRows === 0) {
      res.status(404).send("Usuário não encontrado");
    } else {
      res.send("Usuário deletado com sucesso");
    }
  });
});

module.exports = router;
