# API REST de Gerenciamento de Usuários

API monolítica desenvolvida em Node.js com Express e SQLite para gerenciar usuários.

## Requisitos

- Node.js (versão LTS)
- npm

## Instalação

```bash
cd api-usuarios
npm install
```

## Execução
node test-api.js
```bash
npm start
```

A API rodará em `http://localhost:3000`

## Passo a Passo: Execução e Verificação

1. Abra um terminal na pasta `api-usuarios`.
2. Instale as dependências com `npm install`.
3. Inicie a API com `npm start`.
4. Verifique se a API está online acessando `http://localhost:3000`.
5. Em outro terminal (na mesma pasta), execute `node test-api.js`.
6. Confirme que o script chega em `=== Testes Concluídos ===` sem erros.

## Estrutura do Projeto

```
api-usuarios/
├── src/
│   ├── app.js                 # Aplicação principal
│   ├── routes/
│   │   └── user.routes.js     # Rotas dos usuários
│   ├── controllers/
│   │   └── user.controller.js # Controladores
│   ├── services/
│   │   └── user.service.js    # Lógica de negócio
│   └── database/
│       └── db.js              # Conexão com SQLite
├── package.json
└── database.sqlite            # Banco de dados (criado automaticamente)
```

## Endpoints

### 1. Criar Usuário
**POST** `/users`

Request:
```json
{
	"nome": "João Silva",
	"email": "joao@example.com"
}
```

Response (201):
```json
{
	"message": "Usuário criado com sucesso",
	"usuario": {
		"id": 1,
		"nome": "João Silva",
		"email": "joao@example.com",
		"status": "ativo",
		"created_at": "2024-02-21 10:30:45"
	}
}
```

### 2. Listar Todos os Usuários
**GET** `/users`

Response (200):
```json
{
	"total": 2,
	"usuarios": [
		{
			"id": 1,
			"nome": "João Silva",
			"email": "joao@example.com",
			"status": "ativo",
			"created_at": "2024-02-21 10:30:45"
		},
		{
			"id": 2,
			"nome": "Maria Santos",
			"email": "maria@example.com",
			"status": "ativo",
			"created_at": "2024-02-21 10:31:12"
		}
	]
}
```

### 3. Buscar Usuário por ID
**GET** `/users/:id`

Response (200):
```json
{
	"usuario": {
		"id": 1,
		"nome": "João Silva",
		"email": "joao@example.com",
		"status": "ativo",
		"created_at": "2024-02-21 10:30:45"
	}
}
```

Response (404):
```json
{
	"error": "Usuário não encontrado"
}
```

### 4. Atualizar Usuário
**PUT** `/users/:id`

Request:
```json
{
	"nome": "João Silva Atualizado",
	"status": "ativo"
}
```

Response (200):
```json
{
	"message": "Usuário atualizado com sucesso",
	"usuario": {
		"id": 1,
		"nome": "João Silva Atualizado",
		"email": "joao@example.com",
		"status": "ativo",
		"created_at": "2024-02-21 10:30:45"
	}
}
```

### 5. Deletar Usuário (Marcar como Inativo)
**DELETE** `/users/:id`

Response (200):
```json
{
	"message": "Usuário marcado como inativo",
	"usuario": {
		"id": 1,
		"nome": "João Silva Atualizado",
		"email": "joao@example.com",
		"status": "inativo",
		"created_at": "2024-02-21 10:30:45"
	}
}
```

## Códigos de Status HTTP

- **201**: Usuário criado com sucesso
- **200**: Sucesso
- **400**: Erro de validação
- **404**: Recurso não encontrado
- **500**: Erro interno do servidor

## Validações

- Nome e email são obrigatórios
- Email deve ser único
- Status deve ser "ativo" ou "inativo"
- DELETE apenas marca o usuário como "inativo", não remove do banco

## Testando a API

### Com Thunder Client
1. Abra o arquivo `requests.http` no VS Code
2. Clique em "Send Request" para cada requisição

### Com curl
```bash
# Criar usuário
curl -X POST http://localhost:3000/users \
	-H "Content-Type: application/json" \
	-d '{"nome":"João Silva","email":"joao@example.com"}'

# Listar usuários
curl http://localhost:3000/users

# Buscar usuário
curl http://localhost:3000/users/1

# Atualizar usuário
curl -X PUT http://localhost:3000/users/1 \
	-H "Content-Type: application/json" \
	-d '{"nome":"João Atualizado","status":"ativo"}'

# Deletar usuário
curl -X DELETE http://localhost:3000/users/1
```

### Com script Node
```bash
node test-api.js
```

## Banco de Dados

O banco de dados SQLite é criado automaticamente na primeira execução com a seguinte estrutura:

```sql
CREATE TABLE usuarios (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	nome TEXT NOT NULL,
	email TEXT NOT NULL UNIQUE,
	status TEXT NOT NULL DEFAULT 'ativo',
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

Os dados são salvos em `database.sqlite` na raiz do projeto.

## Nota Importante

- O projeto não utiliza ORM, acesso direto ao SQLite
- DELETE apenas marca como inativo (soft delete)
- Todos os dados salvos no banco persistem entre execuções
