# SaniRec Back

Backend do SaniRec feito com Node.js, Express e SQLite. Salva o bairro, seus indicadores e a posição no ranking junto da localização, quando ela é fornecida.

## Como executar

Use Node.js 22.13 ou superior. O projeto usa o SQLite incluído no Node.js.

1. Rode `npm install`.
2. Rode `npm start`.
3. O servidor fica disponível na porta 3000. Para mudar a porta, defina a variável `PORT`.

O banco é criado em `dados/consultas.sqlite` no primeiro uso. Para testar as rotas, rode `npm test`. Os testes usam um banco em memória.

## Rotas

### POST /consultas

Recebe uma consulta em JSON e retorna o registro criado com status 201. Exemplo de escolha manual.

```json
{
  "codigoBairro": "2611606002",
  "nomeBairro": "Santo Amaro",
  "municipio": "Recife",
  "posicao": 1,
  "agua": 80,
  "esgoto": 70,
  "lixo": 90,
  "indice": 80,
  "latitude": null,
  "longitude": null,
  "modo": "manual"
}
```

Os valores acima são ilustrativos. Para localização, use `modo` igual a `localizacao` e envie latitude e longitude numéricas. Dados inválidos retornam status 400.

### GET /consultas

Retorna as consultas salvas, da mais recente para a mais antiga.

## Estrutura

- `servidor.js` inicia o servidor.
- `aplicacao.js` define as rotas.
- `banco.js` cria e abre o banco SQLite.
- `consultas.test.js` testa o registro e a listagem.

O aplicativo está em [SaniRec-front](https://github.com/paywin/SaniRec-front).

## Privacidade

Este servidor é uma demonstração local. A rota de histórico retorna os registros, inclusive coordenadas quando fornecidas. Não publique o banco nem use o servidor aberto na internet para guardar localizações reais.
