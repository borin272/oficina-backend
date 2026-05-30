const { Router } = require('express');
const usuarioRoutes = require('./usuarioRoutes');
const produtoRoutes = require('./produtoRoutes');

const routes = Router();

routes.use('/usuarios', usuarioRoutes);
routes.use('/produtos', produtoRoutes);

module.exports = routes;
