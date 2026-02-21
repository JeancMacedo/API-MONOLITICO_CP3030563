const UserService = require('../services/user.service');

class UserController {
  // POST /users - Criar novo usuário
  static createUser(req, res) {
    const { nome, email } = req.body;

    // Validação básica
    if (!nome || !email) {
      return res.status(400).json({
        error: 'Nome e email são obrigatórios'
      });
    }

    UserService.createUser(nome, email, (err, user) => {
      if (err) {
        // Verificar se é erro de email duplicado
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({
            error: 'Email já cadastrado'
          });
        }
        return res.status(500).json({
          error: 'Erro ao criar usuário'
        });
      }

      res.status(201).json({
        message: 'Usuário criado com sucesso',
        usuario: user
      });
    });
  }

  // GET /users - Listar todos os usuários
  static getAllUsers(req, res) {
    UserService.getAllUsers((err, usuarios) => {
      if (err) {
        return res.status(500).json({
          error: 'Erro ao listar usuários'
        });
      }

      res.status(200).json({
        total: usuarios.length,
        usuarios: usuarios
      });
    });
  }

  // GET /users/:id - Buscar usuário específico
  static getUserById(req, res) {
    const { id } = req.params;

    UserService.getUserById(id, (err, usuario) => {
      if (err) {
        return res.status(500).json({
          error: 'Erro ao buscar usuário'
        });
      }

      if (!usuario) {
        return res.status(404).json({
          error: 'Usuário não encontrado'
        });
      }

      res.status(200).json({
        usuario: usuario
      });
    });
  }

  // PUT /users/:id - Atualizar usuário
  static updateUser(req, res) {
    const { id } = req.params;
    const { nome, status } = req.body;

    // Validação básica
    if (!nome || !status) {
      return res.status(400).json({
        error: 'Nome e status são obrigatórios'
      });
    }

    // Verificar se o status é válido
    if (!['ativo', 'inativo'].includes(status)) {
      return res.status(400).json({
        error: 'Status deve ser "ativo" ou "inativo"'
      });
    }

    UserService.getUserById(id, (err, usuarioExistente) => {
      if (err) {
        return res.status(500).json({
          error: 'Erro ao buscar usuário'
        });
      }

      if (!usuarioExistente) {
        return res.status(404).json({
          error: 'Usuário não encontrado'
        });
      }

      UserService.updateUser(id, nome, status, (err, usuarioAtualizado) => {
        if (err) {
          return res.status(500).json({
            error: 'Erro ao atualizar usuário'
          });
        }

        res.status(200).json({
          message: 'Usuário atualizado com sucesso',
          usuario: usuarioAtualizado
        });
      });
    });
  }

  // DELETE /users/:id - Deletar usuário (marcar como inativo)
  static deleteUser(req, res) {
    const { id } = req.params;

    UserService.getUserById(id, (err, usuarioExistente) => {
      if (err) {
        return res.status(500).json({
          error: 'Erro ao buscar usuário'
        });
      }

      if (!usuarioExistente) {
        return res.status(404).json({
          error: 'Usuário não encontrado'
        });
      }

      UserService.deleteUser(id, (err, usuarioDeletado) => {
        if (err) {
          return res.status(500).json({
            error: 'Erro ao deletar usuário'
          });
        }

        res.status(200).json({
          message: 'Usuário marcado como inativo',
          usuario: usuarioDeletado
        });
      });
    });
  }
}

module.exports = UserController;
