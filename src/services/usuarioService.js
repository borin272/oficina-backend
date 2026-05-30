const bcrypt = require('bcryptjs');
const usuarioRepository = require('../repositories/usuarioRepository');
const AppError = require('../utils/AppError');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeUserPayload(payload) {
  return {
    nome: payload.nome ? String(payload.nome).trim() : undefined,
    email: payload.email ? String(payload.email).trim().toLowerCase() : undefined,
    senha: payload.senha !== undefined ? String(payload.senha) : undefined
  };
}

function validateCreate(payload) {
  if (!payload.nome) {
    throw new AppError("Campo 'nome' é obrigatório", 400);
  }

  if (!payload.email) {
    throw new AppError("Campo 'email' é obrigatório", 400);
  }

  if (!validateEmail(payload.email)) {
    throw new AppError('E-mail inválido', 400);
  }

  if (!payload.senha) {
    throw new AppError("Campo 'senha' é obrigatório", 400);
  }

  if (payload.senha.length < 6) {
    throw new AppError('A senha deve ter pelo menos 6 caracteres', 400);
  }
}

function validateUpdate(payload) {
  const hasAtLeastOneField = payload.nome !== undefined || payload.email !== undefined || payload.senha !== undefined;

  if (!hasAtLeastOneField) {
    throw new AppError('Informe pelo menos um campo para atualizar', 400);
  }

  if (payload.nome !== undefined && !payload.nome) {
    throw new AppError("Campo 'nome' não pode ficar vazio", 400);
  }

  if (payload.email !== undefined && !validateEmail(payload.email)) {
    throw new AppError('E-mail inválido', 400);
  }

  if (payload.senha !== undefined && payload.senha.length < 6) {
    throw new AppError('A senha deve ter pelo menos 6 caracteres', 400);
  }
}

async function createUsuario(payload) {
  const normalizedPayload = normalizeUserPayload(payload);
  validateCreate(normalizedPayload);

  const userWithSameEmail = await usuarioRepository.findByEmail(normalizedPayload.email);

  if (userWithSameEmail) {
    throw new AppError('E-mail já cadastrado', 400);
  }

  const senhaHash = await bcrypt.hash(normalizedPayload.senha, 10);

  return usuarioRepository.create({
    nome: normalizedPayload.nome,
    email: normalizedPayload.email,
    senhaHash
  });
}

async function listUsuarios() {
  return usuarioRepository.findAll();
}

async function getUsuarioById(id) {
  const usuario = await usuarioRepository.findById(id);

  if (!usuario) {
    throw new AppError('Usuário não encontrado', 404);
  }

  return usuario;
}

async function updateUsuario(id, payload) {
  await getUsuarioById(id);

  const normalizedPayload = normalizeUserPayload(payload);
  validateUpdate(normalizedPayload);

  if (normalizedPayload.email !== undefined) {
    const userWithSameEmail = await usuarioRepository.findByEmail(normalizedPayload.email);

    if (userWithSameEmail && userWithSameEmail.id !== Number(id)) {
      throw new AppError('E-mail já cadastrado', 400);
    }
  }

  const updateData = {
    nome: normalizedPayload.nome,
    email: normalizedPayload.email
  };

  if (normalizedPayload.senha !== undefined) {
    updateData.senhaHash = await bcrypt.hash(normalizedPayload.senha, 10);
  }

  return usuarioRepository.update(id, updateData);
}

async function deleteUsuario(id) {
  await getUsuarioById(id);
  await usuarioRepository.remove(id);
}

module.exports = {
  createUsuario,
  listUsuarios,
  getUsuarioById,
  updateUsuario,
  deleteUsuario
};
