const produtoRepository = require('../repositories/produtoRepository');
const AppError = require('../utils/AppError');

function normalizeProductPayload(payload) {
  return {
    nome: payload.nome ? String(payload.nome).trim() : undefined,
    descricao: payload.descricao !== undefined ? String(payload.descricao).trim() : undefined,
    preco: payload.preco !== undefined ? Number(payload.preco) : undefined,
    quantidade: payload.quantidade !== undefined ? Number(payload.quantidade) : undefined
  };
}

function validateProductPayload(payload, isUpdate = false) {
  const hasAtLeastOneField = payload.nome !== undefined || payload.descricao !== undefined || payload.preco !== undefined || payload.quantidade !== undefined;

  if (isUpdate && !hasAtLeastOneField) {
    throw new AppError('Informe pelo menos um campo para atualizar', 400);
  }

  if (!isUpdate && !payload.nome) {
    throw new AppError("Campo 'nome' é obrigatório", 400);
  }

  if (payload.nome !== undefined && !payload.nome) {
    throw new AppError("Campo 'nome' não pode ficar vazio", 400);
  }

  if (!isUpdate && payload.preco === undefined) {
    throw new AppError("Campo 'preco' é obrigatório", 400);
  }

  if (payload.preco !== undefined && (!Number.isFinite(payload.preco) || payload.preco <= 0)) {
    throw new AppError("Campo 'preco' deve ser um número maior que zero", 400);
  }

  if (!isUpdate && payload.quantidade === undefined) {
    throw new AppError("Campo 'quantidade' é obrigatório", 400);
  }

  if (payload.quantidade !== undefined && (!Number.isInteger(payload.quantidade) || payload.quantidade < 0)) {
    throw new AppError("Campo 'quantidade' deve ser um número inteiro maior ou igual a zero", 400);
  }
}

async function createProduto(payload) {
  const normalizedPayload = normalizeProductPayload(payload);
  validateProductPayload(normalizedPayload);

  return produtoRepository.create(normalizedPayload);
}

async function listProdutos() {
  return produtoRepository.findAll();
}

async function getProdutoById(id) {
  const produto = await produtoRepository.findById(id);

  if (!produto) {
    throw new AppError('Produto não encontrado', 404);
  }

  return produto;
}

async function updateProduto(id, payload) {
  await getProdutoById(id);

  const normalizedPayload = normalizeProductPayload(payload);
  validateProductPayload(normalizedPayload, true);

  return produtoRepository.update(id, normalizedPayload);
}

async function deleteProduto(id) {
  await getProdutoById(id);
  await produtoRepository.remove(id);
}

module.exports = {
  createProduto,
  listProdutos,
  getProdutoById,
  updateProduto,
  deleteProduto
};
