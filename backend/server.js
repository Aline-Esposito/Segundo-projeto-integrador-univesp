// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conexão com MongoDB Atlas
mongoose.connect('mongodb+srv://Ong:ongbastos@cluster0.opzjcvk.mongodb.net/ong?retryWrites=true&w=majority', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB conectado 🚀'))
.catch(err => console.error('Erro ao conectar:', err));

// Modelo para interessados
const Interessado = mongoose.model('Interessado', {
  nome: String,
  email: String,
  telefone: String,
  animal_interesse: String
});

// Rota para salvar interessados
app.post('/interessados', async (req, res) => {
  try {
    const novo = new Interessado(req.body);
    await novo.save();
    res.send({ mensagem: 'Interessado cadastrado com sucesso!' });
  } catch (err) {
    res.status(500).send({ erro: 'Erro ao salvar interessado' });
  }
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
