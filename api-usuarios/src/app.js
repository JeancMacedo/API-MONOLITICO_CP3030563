const express = require('express');
const userRoutes = require('./routes/user.routes');

const app = express();
const PORT = 3000;

// Middleware para processar JSON
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de Gerenciamento de Usuários',
    version: '1.0.0',
    endpoints: {
      createUser: 'POST /users',
      listUsers: 'GET /users',
      getUserById: 'GET /users/:id',
      updateUser: 'PUT /users/:id',
      deleteUser: 'DELETE /users/:id'
    }
  });
});

// Rotas
app.use('/', userRoutes);

// Middleware para erros 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Rota não encontrada'
  });
});

// Middleware para tratamento de erros
app.use((err, req, res, next) => {
  console.error('Erro:', err.message);
  res.status(500).json({
    error: 'Erro interno do servidor'
  });
});

// Iniciar servidor
const server = app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

// Tratamento de erros não capturados
process.on('uncaughtException', (err) => {
  console.error('Erro não capturado:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Rejeição não tratada:', reason);
  process.exit(1);
});
