const { test } = require('node:test');
const assert = require('node:assert/strict');
const { abrirBanco } = require('./banco');
const { criarAplicacao } = require('./aplicacao');

test('registra e lista uma consulta', async () => {
  const banco = abrirBanco(':memory:');
  const servidor = criarAplicacao(banco).listen(0);
  try {
    await new Promise(resolve => servidor.once('listening', resolve));
    const endereco = `http://127.0.0.1:${servidor.address().port}/consultas`;
    const dados = {
      codigoBairro: '2611606002', nomeBairro: 'Santo Amaro', municipio: 'Recife',
      posicao: 1, agua: 80, esgoto: 70, lixo: 90, indice: 80,
      latitude: null, longitude: null, modo: 'manual',
    };
    const resposta = await fetch(endereco, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados),
    });
    assert.equal(resposta.status, 201);
    const lista = await (await fetch(endereco)).json();
    assert.equal(lista.length, 1);
    assert.equal(lista[0].nomeBairro, dados.nomeBairro);
    const invalida = await fetch(endereco, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
    });
    assert.equal(invalida.status, 400);
  } finally {
    await new Promise(resolve => servidor.close(resolve));
    banco.close();
  }
});
