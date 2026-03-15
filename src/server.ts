import express from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "segredo-padrao";

// Endpoint de login
app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;

  // Busca o usuário pelo email
  const usuario = await prisma.user.findUnique({ where: { email } });

  if (!usuario) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  // Compara a senha enviada com o hash salvo
  const senhaCorreta = await bcrypt.compare(password, usuario.password);

  if (!senhaCorreta) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  // Gera o token JWT
  const token = jwt.sign({ id: usuario.id, email: usuario.email }, JWT_SECRET, {
    expiresIn: "1h",
  });

  return res.status(200).json({ token });
});

export { app, prisma };
