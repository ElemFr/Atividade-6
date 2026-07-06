const express = require('express');

const app = express();

const port = process.env.PORT || 3000;
const mensagem = process.env.APP_MESSAGE;

app.use(express.static('public'));

app.get('/api/status', (req, res) => {
  if (!mensagem) {
    throw new Error('Mensagem não configurada.');
  }

  res.json({
    ok: true,
    mensagem
  });
});

app.listen(port, () => {
  console.log(`Servidor iniciado na porta ${port}`);
});