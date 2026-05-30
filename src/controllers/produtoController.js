const produtoService = require('../services/produtoService');
const asyncHandler = require('../utils/asyncHandler');

const create = asyncHandler(async (request, response) => {
  const produto = await produtoService.createProduto(request.body);
  return response.status(201).json(produto);
});

const findAll = asyncHandler(async (request, response) => {
  const produtos = await produtoService.listProdutos();
  return response.status(200).json(produtos);
});

const findOne = asyncHandler(async (request, response) => {
  const produto = await produtoService.getProdutoById(request.params.id);
  return response.status(200).json(produto);
});

const update = asyncHandler(async (request, response) => {
  const produto = await produtoService.updateProduto(request.params.id, request.body);
  return response.status(200).json(produto);
});

const remove = asyncHandler(async (request, response) => {
  await produtoService.deleteProduto(request.params.id);
  return response.status(204).send();
});

module.exports = {
  create,
  findAll,
  findOne,
  update,
  remove
};
