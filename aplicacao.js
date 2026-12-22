const express = require('express');
const { abrirBanco } = require('./banco');

function criarAplicacao(banco = abrirBanco()) {
  const app = express();
  app.use(express.json());

  app.get('/consultas', (req, res) => {
    const consultas = banco.prepare('SELECT * FROM consultas ORDER BY id DESC').all();
    res.json(consultas);
  });

  app.post('/consultas', (req, res) => {
    const { codigoBairro, nomeBairro, municipio, posicao, agua, esgoto, lixo, indice,
      latitude = null, longitude = null, modo } = req.body || {};
    const textos = [codigoBairro, nomeBairro, municipio];
    const percentuais = [agua, esgoto, lixo, indice];
    const coordenadasValidas = modo === 'manual'
      ? latitude === null && longitude === null
      : modo === 'localizacao' && Number.isFinite(latitude) && Number.isFinite(longitude) &&
        latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180;

    if (!textos.every(v => typeof v === 'string' && v.trim().length > 0) ||
      !Number.isInteger(posicao) || posicao < 1 ||
      !percentuais.every(v => Number.isFinite(v) && v >= 0 && v <= 100) ||
      !coordenadasValidas) {
      return res.status(400).json({ erro: 'Dados da consulta inválidos.' });
    }

    const criadoEm = new Date().toISOString();
    const resultado = banco.prepare(`
      INSERT INTO consultas
      (codigoBairro, nomeBairro, municipio, posicao, agua, esgoto, lixo, indice, latitude, longitude, modo, criadoEm)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(codigoBairro, nomeBairro, municipio, posicao, agua, esgoto, lixo, indice,
      latitude, longitude, modo, criadoEm);
    const consulta = banco.prepare('SELECT * FROM consultas WHERE id = ?').get(resultado.lastInsertRowid);
    res.status(201).json(consulta);
  });

  return app;
}

module.exports = { criarAplicacao };
