# API de Login — Testes de Integração

Projeto para a disciplina de **Testes de Software**. Uma API de login com Express + Prisma, testada com Jest e Supertest contra um banco PostgreSQL real rodando no Docker.

## Stack

- **Node.js + TypeScript**
- **Express** — servidor HTTP
- **Prisma ORM** — acesso ao banco de dados
- **bcryptjs** — hash de senha
- **jsonwebtoken** — geração de token JWT
- **Jest** — framework de testes
- **Supertest** — requisições HTTP nos testes
- **Docker** — PostgreSQL 16

## Estrutura do Projeto

```
├── src/
│   └── server.ts              # API Express com POST /auth/login
├── prisma/
│   ├── schema.prisma          # Model User (id, email, password, createdAt)
│   └── migrations/            # Migrations geradas pelo Prisma
├── tests/
│   ├── helpers/
│   │   └── setupDb.ts         # Funções setupDb e teardownDb
│   └── integration/
│       └── login.test.ts      # 3 cenários de teste de login
├── docker-compose.yml         # PostgreSQL 16 na porta 5433 (tmpfs)
├── jest.config.ts
├── tsconfig.json
├── .env.test                  # Variáveis de ambiente para testes
└── package.json
```

## Endpoint

### POST /auth/login

| Campo      | Tipo   |
|------------|--------|
| `email`    | string |
| `password` | string |

**Respostas:**

- `200` — `{ "token": "..." }` — login com sucesso
- `401` — `{ "error": "Credenciais inválidas" }` — email ou senha incorretos

## Testes

São 3 cenários de integração:

1. **Credenciais válidas** → status 200 e token definido
2. **Senha errada** → status 401 e mensagem de erro
3. **Email inexistente** → status 401 e mensagem de erro

## Como Rodar

### Pré-requisitos

- Node.js (v18+)
- Docker

### Passo a passo

```bash
# 1. Instalar dependências
npm install

# 2. Subir o PostgreSQL no Docker
docker compose up -d

# 3. Rodar as migrations
npx dotenv -e .env.test -- npx prisma migrate dev --name criar_tabela_users

# 4. Executar os testes
npm test
```

### Parar o Docker

```bash
docker compose down
```
