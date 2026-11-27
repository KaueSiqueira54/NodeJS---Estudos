const mongoose = require("mongoose");

// Função assincrona para conectar ao MongoDB
const conectarMongoDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/exemplo_db");
    console.log("Conexão ao MongoDB bem sucedida.");
  } catch (error) {
    console.error(`Erro ao conectar ao MongoDB: ${error}`);
    process.exit(1); //Encerra o processo em caso de falha
  }
};

module.exports = conectarMongoDB;
