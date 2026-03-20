const repository = require('../repository/funcionarioRepository');

async function listarFuncionarios(req, res) {
    try {
        const funcionarios = await repository.listar();
        res.status(200).json(funcionarios);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar funcionários', detalhe: error.message });
    }
}

async function cadastrarFuncionario(req, res) {
    try {
        const { nome, cpf, funcao } = req.body;
        
        // Desafio Extra: Validação de campos obrigatórios
        if (!nome || !cpf || !funcao) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        const idInserido = await repository.cadastrar({ nome, cpf, funcao });
        res.status(201).json({ mensagem: 'Funcionário cadastrado com sucesso', id: idInserido });
    } catch (error) {
        // Trata o erro específico do CPF duplicado
        if (error.message === 'CPF já cadastrado') {
            return res.status(409).json({ erro: error.message });
        }
        res.status(500).json({ erro: 'Erro ao cadastrar funcionário', detalhe: error.message });
    }
}

module.exports = { listarFuncionarios, cadastrarFuncionario };