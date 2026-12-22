const { criarAplicacao } = require('./aplicacao');

const porta = process.env.PORT || 3000;
criarAplicacao().listen(porta, '0.0.0.0', () => {
  console.log(`SaniRec disponível na porta ${porta}`);
});
