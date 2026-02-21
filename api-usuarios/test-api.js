// Script de testes para a API de Usuários

const http = require('http');

function makeRequest(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let body = '';

      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          resolve({
            status: res.statusCode,
            data: parsed
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: body
          });
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function runTests() {
  console.log('=== Iniciando Testes da API de Usuários ===\n');

  const runId = Date.now();
  const emailJoao = `joao.${runId}@example.com`;
  const emailMaria = `maria.${runId}@example.com`;
  const emailPedro = `pedro.${runId}@example.com`;

  try {
    // Teste 1: GET na raiz
    console.log('1. Testando GET / ...');
    let result = await makeRequest('GET', '/');
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    console.log('');

    // Teste 2: Criar usuário 1
    console.log('2. Criando primeiro usuário (João Silva)...');
    result = await makeRequest('POST', '/users', {
      nome: 'João Silva',
      email: emailJoao
    });
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    if (result.status !== 201 || !result.data.usuario) {
      throw new Error(`Falha ao criar usuário 1: ${JSON.stringify(result.data)}`);
    }
    const usuario1Id = result.data.usuario.id;
    console.log('');

    // Teste 3: Criar usuário 2
    console.log('3. Criando segundo usuário (Maria Santos)...');
    result = await makeRequest('POST', '/users', {
      nome: 'Maria Santos',
      email: emailMaria
    });
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    if (result.status !== 201 || !result.data.usuario) {
      throw new Error(`Falha ao criar usuário 2: ${JSON.stringify(result.data)}`);
    }
    const usuario2Id = result.data.usuario.id;
    console.log('');

    // Teste 4: Criar usuário 3
    console.log('4. Criando terceiro usuário (Pedro Oliveira)...');
    result = await makeRequest('POST', '/users', {
      nome: 'Pedro Oliveira',
      email: emailPedro
    });
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    if (result.status !== 201 || !result.data.usuario) {
      throw new Error(`Falha ao criar usuário 3: ${JSON.stringify(result.data)}`);
    }
    console.log('');

    // Teste 5: Listar usuários
    console.log('5. Listando todos os usuários...');
    result = await makeRequest('GET', '/users');
    console.log(`Status: ${result.status}`);
    console.log(`Total de usuários: ${result.data.total}`);
    console.log('Usuários:', JSON.stringify(result.data.usuarios, null, 2));
    console.log('');

    // Teste 6: Buscar usuário específico
    console.log(`6. Buscando usuário com ID ${usuario1Id}...`);
    result = await makeRequest('GET', `/users/${usuario1Id}`);
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    console.log('');

    // Teste 7: Atualizar usuário
    console.log(`7. Atualizando usuário ${usuario1Id}...`);
    result = await makeRequest('PUT', `/users/${usuario1Id}`, {
      nome: 'João Silva Atualizado',
      status: 'ativo'
    });
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    console.log('');

    // Teste 8: Deletar usuário (marcar como inativo)
    console.log(`8. Marcando usuário ${usuario2Id} como inativo...`);
    result = await makeRequest('DELETE', `/users/${usuario2Id}`);
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    console.log('');

    // Teste 9: Listar usuários novamente
    console.log('9. Listando usuários após deletar...');
    result = await makeRequest('GET', '/users');
    console.log(`Status: ${result.status}`);
    console.log(`Total de usuários: ${result.data.total}`);
    console.log('Usuários:', JSON.stringify(result.data.usuarios, null, 2));
    console.log('');

    // Teste 10: Tentar criar usuário com email duplicado
    console.log('10. Tentando criar usuário com email duplicado...');
    result = await makeRequest('POST', '/users', {
      nome: 'Outro Nome',
      email: emailJoao
    });
    console.log(`Status: ${result.status}`);
    console.log('Response:', JSON.stringify(result.data, null, 2));
    console.log('');

    console.log('=== Testes Concluídos ===');

  } catch (error) {
    console.error('Erro durante os testes:', error);
  }
}

runTests();
