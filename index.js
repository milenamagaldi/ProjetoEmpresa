require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { listarFuncionarios, cadastrarFuncionario } = require('./controller/funcionarioController');

const app = express();
const port = process.env.PORT || 3071;

app.use(cors());
app.use(express.json());

// Rotas da API
app.get('/funcionarios', listarFuncionarios);
app.post('/funcionarios', cadastrarFuncionario);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});