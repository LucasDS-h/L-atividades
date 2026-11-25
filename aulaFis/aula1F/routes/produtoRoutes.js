const express = require('express')

const router = express.Router()

const {
    listarTodos,
    buscarPorID,
    criar,
    atualizar,
    excluir } = require('../controllers/produtoController')

router.get('/listarTodos', listarTodos);
router.get('/buscarPorID/id', buscarPorID);
router.post('/criar', criar);
router.put('atualizar/id', atualizar);
router.delete('/excluir/id', excluir);