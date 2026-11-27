// Controlador para listar todos os produtos

function getProdutos(request, response) {
  const produtos = [
    { id: 1, nome: "Arroz", preco: 29.99 },
    { id: 2, nome: "Feijão", preco: 9.99 },
  ];

  //Define status de sucesso e envia a lista de produtos como JSON
  response.statusCode = 200;
  response.end(JSON.stringify(produtos));
}

//Controlador para criar um novo produto
function createProduto(request, response) {
  let body = "";

  // Recebe os dados do corpo da requisição em partes (chunks)
  request.on("data", (chunck) => {
    body += chunck.toString();
  });

  //Processa os dados após a recepção completa
  request.on("end", () => {
    try {
      const novoProduto = JSON.parse(body); //Converte o corpo da requisição de JSON para um objeto
      novoProduto.id = Date.now(); //Gera um ID único (na aplicação real, o banco de dados geraria o ID)

      //Define o status de criação e envia o produto criado como resposta
      response.statusCode = 201;
      response.end(
        JSON.stringify({ message: "Produto criado", produto: novoProduto }),
      );
    } catch (error) {
      //Lida com erros de parsing JSON
      response.statusCode = 400;
      response.end(JSON.stringify({ message: "Erro ao processar o produto" }));
    }
  });
}

//Controlador para atualizar um produto
function updateProduto(request, response) {
  const id = request.url.split("/")[3]; //Extrai o ID da URL
  let body = "";

  //Recebe os dados do corpo da requisição em partes (chunks)
  request.on("data", (chunk) => {
    body += chunk.toString();
  });

  //Processa os dados após a recepção completa
  request.on("end", () => {
    try {
      const produtoAtualizado = JSON.parse(body); //Converte o corpo da requisição de JSON para um objeto
      produtoAtualizado.id = parseInt(id, 10); //Garante que o ID seja um número inteiro

      //Define o status de sucesso e envia o produto atualizado como resposta
      response.statusCode = 200;
      response.end(
        JSON.stringify({
          message: "Produto atualizado",
          produto: produtoAtualizado,
        }),
      );
    } catch (error) {
      //Lida com erros de parsing JSON
      response.statusCode = 400;
      response.end(JSON.stringify({ message: "Erro ao processar o produto" }));
    }
  });
}

//Controlador para deletar um produto
function deleteProduto(request, response) {
  const id = request.url.split("/")[3]; // Extrai o ID da URL

  //Define o status de sucesso e envia uma mensagem confirmando a exclusão
  response.statusCode = 200;
  response.end(JSON.stringify({ message: `Produto com o ID ${id} deletado.` }));
}

//Exporta os controladores para serem usados em outros módulos
module.exports = {
  getProdutos,
  createProduto,
  updateProduto,
  deleteProduto,
};
