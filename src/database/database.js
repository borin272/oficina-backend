const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let database;

async function connectDatabase() {
  if (database) {
    return database;
  }

  database = await open({
    filename: process.env.DB_FILE || './database.sqlite',
    driver: sqlite3.Database
  });

  await database.exec('PRAGMA foreign_keys = ON');

  await database.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      senha_hash TEXT NOT NULL,
      data_criacao TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS produtos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      descricao TEXT,
      preco REAL NOT NULL,
      quantidade INTEGER NOT NULL DEFAULT 0,
      data_criacao TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  return database;
}

module.exports = { connectDatabase };
