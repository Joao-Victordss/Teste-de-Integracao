import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Usuário de teste padrão
const USUARIO_TESTE = {
  email: "joao@teste.com",
  senha: "senha123",
};

// Limpa a tabela e insere o usuário de teste
async function setupDb() {
  await prisma.user.deleteMany();

  const senhaHash = await bcrypt.hash(USUARIO_TESTE.senha, 10);

  await prisma.user.create({
    data: {
      email: USUARIO_TESTE.email,
      password: senhaHash,
    },
  });
}

// Limpa a tabela e desconecta do banco
async function teardownDb() {
  await prisma.user.deleteMany();
  await prisma.$disconnect();
}

export { setupDb, teardownDb, USUARIO_TESTE };
