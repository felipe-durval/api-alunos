// routes/alunoRoutes.js
const express = require("express");
const router = express.Router();

const db = require("../data/db");
const { autenticarToken } = require("../middleware/auth");

// função auxiliar para média
function calcularMedia(aluno) {
  return (aluno.nota1 + aluno.nota2) / 2;
}

// GET /alunos -> lista todos
router.get("/", autenticarToken, (req, res) => {
  return res.json(db.alunos);
});

// GET /alunos/medias -> nome + média
router.get("/medias", autenticarToken, (req, res) => {
  const resultado = db.alunos.map(aluno => ({
    id: aluno.id,
    nome: aluno.nome,
    media: calcularMedia(aluno)
  }));

  return res.json(resultado);
});

// GET /alunos/aprovados -> nome + média + status
router.get("/aprovados", autenticarToken, (req, res) => {
  const resultado = db.alunos.map(aluno => {
    const media = calcularMedia(aluno);
    const status = media >= 6 ? "aprovado" : "reprovado";

    return {
      id: aluno.id,
      nome: aluno.nome,
      media,
      status
    };
  });

  return res.json(resultado);
});

// GET /alunos/:id -> aluno específico
router.get("/:id", autenticarToken, (req, res) => {
  const id = parseInt(req.params.id);
  const aluno = db.alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  return res.json(aluno);
});

// POST /alunos -> cria aluno
router.post("/", autenticarToken, (req, res) => {
  const { nome, ra, nota1, nota2 } = req.body;

  if (!nome || !ra || nota1 === undefined || nota2 === undefined) {
    return res.status(400).json({ erro: "nome, ra, nota1 e nota2 são obrigatórios" });
  }

  const novoAluno = {
    id: db.proximoIdAluno++,
    nome,
    ra,
    nota1: parseFloat(nota1),
    nota2: parseFloat(nota2)
  };

  db.alunos.push(novoAluno);

  return res.status(201).json({
    mensagem: "Aluno criado com sucesso",
    aluno: novoAluno
  });
});

// PUT /alunos/:id -> altera aluno
router.put("/:id", autenticarToken, (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, ra, nota1, nota2 } = req.body;

  const aluno = db.alunos.find(a => a.id === id);

  if (!aluno) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  if (nome !== undefined) aluno.nome = nome;
  if (ra !== undefined) aluno.ra = ra;
  if (nota1 !== undefined) aluno.nota1 = parseFloat(nota1);
  if (nota2 !== undefined) aluno.nota2 = parseFloat(nota2);

  return res.json({
    mensagem: "Aluno atualizado com sucesso",
    aluno
  });
});

// DELETE /alunos/:id -> remove aluno
router.delete("/:id", autenticarToken, (req, res) => {
  const id = parseInt(req.params.id);

  const indice = db.alunos.findIndex(a => a.id === id);

  if (indice === -1) {
    return res.status(404).json({ erro: "Aluno não encontrado" });
  }

  const alunoRemovido = db.alunos.splice(indice, 1)[0];

  return res.json({
    mensagem: "Aluno removido com sucesso",
    aluno: alunoRemovido
  });
});

module.exports = router;
