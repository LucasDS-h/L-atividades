const produtoModel = require('../models/produtoModel');

const produtoController = {
    async listar(req, res) {
        try {
            const produtos = await produtoModel.listarTodos();
            return res.status(200).json(produtos);
        }catch(erro){
            console.error('erro ao listar produtos', erro);
            return res.status(500).json({Mensagem: 'erro ao consultar produto'});
        }
    },

    async buscarPorID(req, res){
        try{
            const id = Number(req.params.id);
            if(!Number.isInteger(id) || id <= 0) {
                return res.status(400).json ({Mensagem: 'id invalido'});
            }

            const produto = await produtoModel.buscarPorID(id);
            if(!produto) {
                return res.status(404).json({Mensagem: 'produto não encontrado'});
            }

            return res.status(200).json(produto)
        }catch(erro) {
            console.error('erro ao buscar produto:', erro);
            return res.status(500).json({Mensagem: 'erro ao consultar produto'});
        }
    },

    async criar(req, res){
        try{
            const { nome, descricao, preco } = req.body;
            const precoNumero = Number(preco);

            if(!nome || !String(nome).trim() || preco === undefined ||
                preco === '' || !Number.isFinite(precoNumero) || precoNumero <= 0) {
                    return res.status(400).json({Mensagem: 'informe valores validos'});
                }

                const id = await produtoModel.criar({
                    nome: String(nome).trim(),
                    descricao : descricao ? String(descricao).trim() : null,
                    preco: precoNumero
                });

                return res.status(201).json({ Mensagem: 'produto cadastrado com sucesso'})
        } catch (erro) {
            console.error('erro ao cadastrar produto', erro);
            return res.status(500).json({ Mensagem: 'erro ao cadastrar produto'});
        }
    },

}