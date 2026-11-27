const mysql = require("mysql2"); // Importando biblioteca do mysql

// Cria a conexão com o bd mysql
const connection = mysql.createConnection({
  host: "localhost", //Endereço do servidor MySQL (ou IP)
  user: "user", //Nome de usuário do MySQL
  password: "senha", //Senha do usuario
  database: "exemplo_db", // Nome do banco de dados
});

// Conecta o banco de dados

connection.connect((error) => {
  if (error) {
    console.log(`Erro ao conectar com o bando de dados: ${error}`);
    return;
  }

  console.log("Conectado com o banco de dados MySQL. Conexão bem sucedida.");

  //fecha a conexão após o teste
  //   connection.end((endError) => {
  //     if (endError) {
  //       console.log(`Erro ao encerrar conexão: ${endError}`);
  //     } else {
  //       console.log("Conexão encerrada com sucesso.");
  //     }
  //   });
});

module.exports = connection;
