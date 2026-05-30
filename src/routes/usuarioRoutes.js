const { Router } = require('express');
const usuarioController = require('../controllers/usuarioController');

const usuarioRoutes = Router();

usuarioRoutes.post('/', usuarioController.create);
usuarioRoutes.get('/', usuarioController.findAll);
usuarioRoutes.get('/:id', usuarioController.findOne);
usuarioRoutes.put('/:id', usuarioController.update);
usuarioRoutes.delete('/:id', usuarioController.remove);

module.exports = usuarioRoutes;
