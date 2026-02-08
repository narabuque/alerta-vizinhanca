import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// rota de teste
app.get("/teste", (req, res) => {
  res.json({ mensagem: "Back-end funcionando!" });
});

// lista temporária de usuários
const usuarios = [];

// rota de cadastro
app.post("/cadastro", (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ mensagem: "Preencha todos os campos" });
  }

  const usuarioExiste = usuarios.find(u => u.email === email);

  if (usuarioExiste) {
    return res.status(400).json({ mensagem: "E-mail já cadastrado" });
  }

  const novoUsuario = {
    id: usuarios.length + 1,
    nome,
    email,
    senha
  };

  usuarios.push(novoUsuario);

  res.json({ mensagem: "Usuário cadastrado com sucesso" });
});

// rota de login
app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  const usuario = usuarios.find(u => u.email === email);

  if (!usuario) {
    return res.status(400).json({ mensagem: "Usuário não encontrado" });
  }

  if (usuario.senha !== senha) {
    return res.status(400).json({ mensagem: "Senha incorreta" });
  }

  res.json({
    mensagem: "Login realizado com sucesso",
    usuario: {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email
    }
  });
});

// lista temporária de alertas
const alertas = [];

// criar alerta
app.post("/alertas", (req, res) => {
  const { titulo, descricao } = req.body;

  if (!titulo || !descricao) {
    return res.status(400).json({ mensagem: "Preencha todos os campos" });
  }

  const novoAlerta = {
    id: alertas.length + 1,
    titulo,
    descricao
  };

  alertas.push(novoAlerta);

  res.json({ mensagem: "Alerta criado com sucesso" });
});

// listar alertas
app.get("/alertas", (req, res) => {
  res.json(alertas);
});


app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
