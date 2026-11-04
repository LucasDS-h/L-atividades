const usuario =  require("../models/usuario_model.js");

const cadastrar = async (req, res) => {
    try {
        //const {nome, cpf, email, senha} = req.body;//

        let retorno = await usuario.cadastrar(req.body);

        res.status(201).json(retorno).end();
    }catch (err) {
        res.status(500).json({ erro : err.message }).end();
    }
};

const listar = async (req, res) => {
    try {
        const usuarios = await usuario.listar();

        res.status(200).json(usuarios).end();
    }catch (err) {
        res.status(500).json({erro: err.message}).end();
    }
};

const buscar = async (req, res) => {
    try {
        //http://localhost:3000/usuario/buscar/3
        const id = req.params.id;

        const info = await usuario.buscar(id);

        if(info.length == 0 ) {
            res.status(404).json({info: `Usuario ${id} não encontrado`}).end();
        }else {
            delete info[0].senha;

            res.status(200).json(info[0]).end();
        }
    }catch (err) {
        res.status(500).json({erro: err.message}).end();
    }
};

const excluir = async (req, res) => {
    try {
        const id = req.params.id;

        const numLinhas = await usuario.excluir(id);

        if(numLinhas == 0) {
            res.status(404).json({info: 
                "Não foi possivel excluir o usuario"}).end();
        }else {
            res.status(204).json({info: 
                "Usuario excluido com sucesso!"}).end();
        }
    }catch (err) {
        res.status(500).json({erro: err.message}).end();
    }
};


module.exports = {
    cadastrar,
    listar,
    buscar,
    excluir
};