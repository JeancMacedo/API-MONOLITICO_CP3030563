const db = require('../database/db');

class UserService {
  // Criar novo usuário
  static createUser(nome, email, callback) {
    const query = 'INSERT INTO usuarios (nome, email, status) VALUES (?, ?, ?)';
    
    db.run(query, [nome, email, 'ativo'], function(err) {
      if (err) {
        callback(err, null);
      } else {
        // Retornar o usuário criado
        const getUserQuery = 'SELECT * FROM usuarios WHERE id = ?';
        db.get(getUserQuery, [this.lastID], (err, row) => {
          callback(err, row);
        });
      }
    });
  }

  // Listar todos os usuários
  static getAllUsers(callback) {
    const query = 'SELECT * FROM usuarios ORDER BY id';
    
    db.all(query, (err, rows) => {
      callback(err, rows);
    });
  }

  // Buscar usuário por ID
  static getUserById(id, callback) {
    const query = 'SELECT * FROM usuarios WHERE id = ?';
    
    db.get(query, [id], (err, row) => {
      callback(err, row);
    });
  }

  // Atualizar usuário (nome e status)
  static updateUser(id, nome, status, callback) {
    const query = 'UPDATE usuarios SET nome = ?, status = ? WHERE id = ?';
    
    db.run(query, [nome, status, id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        // Retornar o usuário atualizado
        const getUserQuery = 'SELECT * FROM usuarios WHERE id = ?';
        db.get(getUserQuery, [id], (err, row) => {
          callback(err, row);
        });
      }
    });
  }

  // Deletar usuário (marcar como inativo)
  static deleteUser(id, callback) {
    const query = 'UPDATE usuarios SET status = ? WHERE id = ?';
    
    db.run(query, ['inativo', id], function(err) {
      if (err) {
        callback(err, null);
      } else {
        // Retornar o usuário marcado como inativo
        const getUserQuery = 'SELECT * FROM usuarios WHERE id = ?';
        db.get(getUserQuery, [id], (err, row) => {
          callback(err, row);
        });
      }
    });
  }
}

module.exports = UserService;
