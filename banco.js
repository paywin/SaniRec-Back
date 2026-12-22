const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const path = require('node:path');

function abrirBanco(arquivo = path.join(__dirname, 'dados', 'consultas.sqlite')) {
  if (arquivo !== ':memory:') fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const banco = new DatabaseSync(arquivo);
  banco.exec(`
    CREATE TABLE IF NOT EXISTS consultas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      codigoBairro TEXT NOT NULL,
      nomeBairro TEXT NOT NULL,
      municipio TEXT NOT NULL,
      posicao INTEGER NOT NULL,
      agua REAL NOT NULL,
      esgoto REAL NOT NULL,
      lixo REAL NOT NULL,
      indice REAL NOT NULL,
      latitude REAL,
      longitude REAL,
      modo TEXT NOT NULL,
      criadoEm TEXT NOT NULL
    )
  `);
  return banco;
}

module.exports = { abrirBanco };
