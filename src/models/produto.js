function mapProdutoFromDatabase(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    nome: row.nome,
    descricao: row.descricao,
    preco: row.preco,
    quantidade: row.quantidade,
    dataCriacao: row.data_criacao
  };
}

module.exports = { mapProdutoFromDatabase };
