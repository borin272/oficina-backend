const { connectDatabase } = require('../database/database');
const { mapUsuarioFromDatabase } = require('../models/usuario');

async function create({ nome, email, senhaHash }) {
  const database = await connectDatabase();
  const result = await database.run(
    'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
    [nome, email, senhaHash]
  );

  return findById(result.lastID);
}

async function findAll() {
  const database = await connectDatabase();
  const rows = await database.all(
    'SELECT id, nome, email, data_criacao FROM usuarios ORDER BY id DESC'
  );

  return rows.map(mapUsuarioFromDatabase);
}

async function findById(id) {
  const database = await connectDatabase();
  const row = await database.get(
    'SELECT id, nome, email, data_criacao FROM usuarios WHERE id = ?',
    [id]
  );

  return mapUsuarioFromDatabase(row);
}

async function findByEmail(email) {
  const database = await connectDatabase();
  return database.get('SELECT * FROM usuarios WHERE email = ?', [email]);
}

async function update(id, data) {
  const database = await connectDatabase();
  const fields = [];
  const values = [];

  if (data.nome !== undefined) {
    fields.push('nome = ?');
    values.push(data.nome);
  }

  if (data.email !== undefined) {
    fields.push('email = ?');
    values.push(data.email);
  }

  if (data.senhaHash !== undefined) {
    fields.push('senha_hash = ?');
    values.push(data.senhaHash);
  }

  values.push(id);

  await database.run(
    `UPDATE usuarios SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return findById(id);
}

async function remove(id) {
  const database = await connectDatabase();
  await database.run('DELETE FROM usuarios WHERE id = ?', [id]);
}

module.exports = {
  create,
  findAll,
  findById,
  findByEmail,
  update,
  remove
};
