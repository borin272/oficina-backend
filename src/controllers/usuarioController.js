const usuarioService = require('../services/usuarioService');
const asyncHandler = require('../utils/asyncHandler');

const create = asyncHandler(async (request, response) => {
  const usuario = await usuarioService.createUsuario(request.body);
  return response.status(201).json(usuario);
});

const findAll = asyncHandler(async (request, response) => {
  const usuarios = await usuarioService.listUsuarios();
  return response.status(200).json(usuarios);
});

const findOne = asyncHandler(async (request, response) => {
  const usuario = await usuarioService.getUsuarioById(request.params.id);
  return response.status(200).json(usuario);
});

const update = asyncHandler(async (request, response) => {
  const usuario = await usuarioService.updateUsuario(request.params.id, request.body);
  return response.status(200).json(usuario);
});

const remove = asyncHandler(async (request, response) => {
  await usuarioService.deleteUsuario(request.params.id);
  return response.status(204).send();
});

module.exports = {
  create,
  findAll,
  findOne,
  update,
  remove
};
