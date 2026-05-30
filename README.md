## Dados do aluno

- **Nome completo:** Lucas Borin de Oliveira
- **Matrícula:** 202610413
- **E-mail:** lucas.borindeoliveira@gmail.com


## Como instalar e rodar localmente

### 1. Clonar o repositório

```bash
git clone LINK_DO_SEU_REPOSITORIO
cd api-loja-suplementos
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

No Windows PowerShell, use:

```powershell
copy .env.example .env
```

### 4. Rodar o projeto

Modo desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

A API ficará disponível em:

```text
http://localhost:3000
```

O banco SQLite será criado automaticamente no arquivo `database.sqlite` ao iniciar o servidor.

## Endpoints disponíveis

### Usuários

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/usuarios` | Cadastra um novo usuário |
| GET | `/usuarios` | Lista todos os usuários |
| GET | `/usuarios/:id` | Busca um usuário pelo ID |
| PUT | `/usuarios/:id` | Atualiza os dados de um usuário |
| DELETE | `/usuarios/:id` | Remove um usuário pelo ID |

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/produtos` | Cadastra um novo produto |
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/:id` | Busca um produto pelo ID |
| PUT | `/produtos/:id` | Atualiza os dados de um produto |
| DELETE | `/produtos/:id` | Remove um produto pelo ID |

---

# Exemplos de uso - Usuários

## POST /usuarios

Cadastra um novo usuário. A senha é salva no banco como hash e não é retornada na resposta.

### Body

```json
{
  "nome": "Lucas Borin",
  "email": "lucas@gmail.com",
  "senha": "123456"
}
```

### Resposta 201

```json
{
  "id": 1,
  "nome": "Lucas Borin",
  "email": "lucas@gmail.com",
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 400

```json
{
  "erro": "E-mail já cadastrado"
}
```

Outro erro possível:

```json
{
  "erro": "Campo 'nome' é obrigatório"
}
```

## GET /usuarios

Retorna a lista de todos os usuários cadastrados.

### Resposta 200

```json
[
  {
    "id": 1,
    "nome": "Lucas Borin",
    "email": "lucas@gmail.com",
    "dataCriacao": "2026-05-30 15:20:10"
  }
]
```

## GET /usuarios/:id

Retorna um usuário pelo ID.

### Exemplo

```text
GET /usuarios/1
```

### Resposta 200

```json
{
  "id": 1,
  "nome": "Lucas Borin",
  "email": "lucas@gmail.com",
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 404

```json
{
  "erro": "Usuário não encontrado"
}
```

## PUT /usuarios/:id

Atualiza os dados de um usuário. É possível atualizar nome, e-mail e senha.

### Exemplo

```text
PUT /usuarios/1
```

### Body

```json
{
  "nome": "Lucas Borin de Oliveira",
  "email": "lucas.borin@gmail.com",
  "senha": "novaSenha123"
}
```

### Resposta 200

```json
{
  "id": 1,
  "nome": "Lucas Borin de Oliveira",
  "email": "lucas.borin@gmail.com",
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 400

```json
{
  "erro": "E-mail inválido"
}
```

### Resposta 404

```json
{
  "erro": "Usuário não encontrado"
}
```

## DELETE /usuarios/:id

Remove um usuário pelo ID.

### Exemplo

```text
DELETE /usuarios/1
```

### Resposta 204

Não retorna corpo na resposta.

### Resposta 404

```json
{
  "erro": "Usuário não encontrado"
}
```

---

# Exemplos de uso - Produtos

## POST /produtos

Cadastra um novo produto da loja de suplementos.

### Body

```json
{
  "nome": "Whey Protein Concentrado 900g",
  "descricao": "Suplemento proteico sabor chocolate.",
  "preco": 119.90,
  "quantidade": 20
}
```

### Resposta 201

```json
{
  "id": 1,
  "nome": "Whey Protein Concentrado 900g",
  "descricao": "Suplemento proteico sabor chocolate.",
  "preco": 119.9,
  "quantidade": 20,
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 400

```json
{
  "erro": "Campo 'nome' é obrigatório"
}
```

Outro erro possível:

```json
{
  "erro": "Campo 'preco' deve ser um número maior que zero"
}
```

## GET /produtos

Retorna a lista de todos os produtos cadastrados.

### Resposta 200

```json
[
  {
    "id": 1,
    "nome": "Whey Protein Concentrado 900g",
    "descricao": "Suplemento proteico sabor chocolate.",
    "preco": 119.9,
    "quantidade": 20,
    "dataCriacao": "2026-05-30 15:20:10"
  }
]
```

## GET /produtos/:id

Retorna um produto pelo ID.

### Exemplo

```text
GET /produtos/1
```

### Resposta 200

```json
{
  "id": 1,
  "nome": "Whey Protein Concentrado 900g",
  "descricao": "Suplemento proteico sabor chocolate.",
  "preco": 119.9,
  "quantidade": 20,
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 404

```json
{
  "erro": "Produto não encontrado"
}
```

## PUT /produtos/:id

Atualiza os dados de um produto.

### Exemplo

```text
PUT /produtos/1
```

### Body

```json
{
  "nome": "Creatina Monohidratada 300g",
  "descricao": "Creatina pura para força e desempenho.",
  "preco": 89.90,
  "quantidade": 35
}
```

### Resposta 200

```json
{
  "id": 1,
  "nome": "Creatina Monohidratada 300g",
  "descricao": "Creatina pura para força e desempenho.",
  "preco": 89.9,
  "quantidade": 35,
  "dataCriacao": "2026-05-30 15:20:10"
}
```

### Resposta 400

```json
{
  "erro": "Campo 'quantidade' deve ser um número inteiro maior ou igual a zero"
}
```

### Resposta 404

```json
{
  "erro": "Produto não encontrado"
}
```

## DELETE /produtos/:id

Remove um produto pelo ID.

### Exemplo

```text
DELETE /produtos/1
```

### Resposta 204

Não retorna corpo na resposta.

### Resposta 404

```json
{
  "erro": "Produto não encontrado"
}
```

---

## Exemplos para testar com cURL

### Criar usuário

```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Lucas Borin","email":"lucas@gmail.com","senha":"123456"}'
```

### Criar produto

```bash
curl -X POST http://localhost:3000/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Whey Protein Concentrado 900g","descricao":"Suplemento proteico sabor chocolate.","preco":119.90,"quantidade":20}'
```

### Listar produtos

```bash
curl http://localhost:3000/produtos
```
