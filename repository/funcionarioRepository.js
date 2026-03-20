const db = require('../server/db');

async function listar() {
    const [rows] = await db.query('SELECT * FROM funcionario');
    return rows;
}

async function cadastrar(funcionario) {
    const { nome, cpf, funcao } = funcionario;
    
    // Desafio Extra: Verifica se o CPF já está cadastrado
    const [existente] = await db.query('SELECT id FROM funcionario WHERE cpf = ?', [cpf]);
    if (existente.length > 0) {
        throw new Error('CPF já cadastrado');
    }

    const [result] = await db.query(
        'INSERT INTO funcionario (nome, cpf, funcao) VALUES (?, ?, ?)',
        [nome, cpf, funcao]
    );
    return result.insertId;
}

module.exports = { listar, cadastrar };