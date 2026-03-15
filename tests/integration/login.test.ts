import request from "supertest";
import { app, prisma } from "../../src/server";
import { setupDb, teardownDb, USUARIO_TESTE } from "../helpers/setupDb";

// Prepara o banco antes dos testes e limpa depois
beforeAll(async () => {
  await setupDb();
});

afterAll(async () => {
  await teardownDb();
  await prisma.$disconnect();
});

describe("POST /auth/login", () => {
  it("deve retornar 200 e um token quando as credenciais forem válidas", async () => {
    const resposta = await request(app)
      .post("/auth/login")
      .send({
        email: USUARIO_TESTE.email,
        password: USUARIO_TESTE.senha,
      });

    expect(resposta.status).toBe(200);
    expect(resposta.body.token).toBeDefined();
  });

  it("deve retornar 401 quando a senha estiver errada", async () => {
    const resposta = await request(app)
      .post("/auth/login")
      .send({
        email: USUARIO_TESTE.email,
        password: "senhaErrada",
      });

    expect(resposta.status).toBe(401);
    expect(resposta.body.error).toBe("Credenciais inválidas");
  });

  it("deve retornar 401 quando o email não existir", async () => {
    const resposta = await request(app)
      .post("/auth/login")
      .send({
        email: "naoexiste@teste.com",
        password: "senha123",
      });

    expect(resposta.status).toBe(401);
    expect(resposta.body.error).toBe("Credenciais inválidas");
  });
});
