require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// Conexão MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(()=> console.log('MongoDB conectado com sucesso'))
.catch(err => console.error('Erro MongoDB:', err));

// Rotas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/entries', require('./routes/entries'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Servidor rodando na porta ${PORT}`));
