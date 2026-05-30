const { Router } = require('express');
const produtoController = require('../controllers/produtoController');

const produtoRoutes = Router();

produtoRoutes.post('/', produtoController.create);
produtoRoutes.get('/', produtoController.findAll);
produtoRoutes.get('/:id', produtoController.findOne);
produtoRoutes.put('/:id', produtoController.update);
produtoRoutes.delete('/:id', produtoController.remove);

module.exports = produtoRoutes;
