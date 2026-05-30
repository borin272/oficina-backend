const { connectDatabase } = require('../database/database');
const { mapProdutoFromDatabase } = require('../models/produto');

async function create({ nome, descricao, preco, quantidade }) {
  const database = await connectDatabase();
  const result = await database.run(
    'INSERT INTO produtos (nome, descricao, preco, quantidade) VALUES (?, ?, ?, ?)',
    [nome, descricao || null, preco, quantidade]
  );

  return findById(result.lastID);
}

async function findAll() {
  const database = await connectDatabase();
  const rows = await database.all(
    'SELECT id, nome, descricao, preco, quantidade, data_criacao FROM produtos ORDER BY id DESC'
  );

  return rows.map(mapProdutoFromDatabase);
}

async function findById(id) {
  const database = await connectDatabase();
  const row = await database.get(
    'SELECT id, nome, descricao, preco, quantidade, data_criacao FROM produtos WHERE id = ?',
    [id]
  );

  return mapProdutoFromDatabase(row);
}

async function update(id, data) {
  const database = await connectDatabase();
  const fields = [];
  const values = [];

  if (data.nome !== undefined) {
    fields.push('nome = ?');
    values.push(data.nome);
  }

  if (data.descricao !== undefined) {
    fields.push('descricao = ?');
    values.push(data.descricao || null);
  }

  if (data.preco !== undefined) {
    fields.push('preco = ?');
    values.push(data.preco);
  }

  if (data.quantidade !== undefined) {
    fields.push('quantidade = ?');
    values.push(data.quantidade);
  }

  values.push(id);

  await database.run(
    `UPDATE produtos SET ${fields.join(', ')} WHERE id = ?`,
    values
  );

  return findById(id);
}

async function remove(id) {
  const database = await connectDatabase();
  await database.run('DELETE FROM produtos WHERE id = ?', [id]);
}

module.exports = {
  create,
  findAll,
  findById,
  update,
  remove
};
