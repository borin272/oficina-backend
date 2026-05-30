function mapUsuarioFromDatabase(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    nome: row.nome,
    email: row.email,
    dataCriacao: row.data_criacao
  };
}

module.exports = { mapUsuarioFromDatabase };
