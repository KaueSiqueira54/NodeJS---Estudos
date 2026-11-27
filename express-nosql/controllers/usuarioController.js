const Usuario = require("../models/Usuario");

// Criar novo usuário

exports.criarUsuario = async (request, response) => {
  try {
    const usuario = new Usuario(request.body);
    await usuario.save();
    response.status(201).json(usuario);
  } catch (error) {
    response.status(400).json({ mensagem: `Erro ao criar usuário: ${error}` });
  }
};

// Obter todos os usuarios
exports.obterUsuarios = async (request, response) => {
  try {
    const usuarios = await Usuario.find();
    response.status(200).json(usuarios);
  } catch (error) {
    response
      .status(500)
      .json({ mensagem: `Erro ao buscar usuários: ${error}` });
  }
};

// Atualizar um usuário
exports.atualizarUsuario = async (request, response) => {
  try {
    const { id } = request.params;
    const usuarioAtualizado = await Usuario.findByIdAndUpdate(
      id,
      request.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!usuarioAtualizado) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    response.status(200).json(usuarioAtualizado);
  } catch (error) {
    response
      .status(400)
      .json({ mensagem: `Erro ao atualizar usuário: ${error}` });
  }
};

// Deletar um usuário
exports.deletarUsuario = async (request, response) => {
  try {
    const { id } = request.params;
    const usuarioDeletado = await Usuario.findByIdAndDelete(id);
    if (!usuarioDeletado) {
      return response.status(404).json({ mensagem: "Usuário não encontrado." });
    }

    response
      .status(200)
      .json({ mensagem: `Usuário com o id: ${id} deletado com sucesso.` });
  } catch (error) {
    response
      .status(500)
      .json({ mensagem: `Erro ao deletar usuário: ${error}` });
  }
};
