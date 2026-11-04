const express = require("express");

const routes = express.Router();

const { 
    cadastrar,
    listar,
    buscar, 
    excluir, 
    atualizar, 
    alterar } = require("../controllers/filme_controllers.js");

routes.post("/cadastrar", cadastrar);
routes.get("/listar", listar);
routes.get("/buscar/:id", buscar);
routes.delete("/excluir/:id", excluir);


module.exports = routes;