// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const db = require('../data/db');
const { JWT_SECRET } = require('../middleware/auth');

// POST /register
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ erro: 'username e password são obrigatórios' });
  }

  const usuarioExistente = db.usuarios.find(u => u.username === username);
  if (usuarioExistente) {
    return res.status(400).json({ erro: 'Usuário já existe' });
  }

  const novoUsuario = {
    id: db.proximoIdUsuario++,
    username,
    password
  };

  db.usuarios.push(novoUsuario);

  return res.status(201).json({
    mensagem: 'Usuário criado com sucesso',
    usuario: {
      id: novoUsuario.id,
      username: novoUsuario.username
    }
  });
});

// POST /login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ erro: 'username e password são obrigatórios' });
  }

  const usuario = db.usuarios.find(
    u => u.username === username && u.password === password
  );

  if (!usuario) {
    return res.status(401).json({ erro: 'Credenciais inválidas' });
  }

  const token = jwt.sign(
    { id: usuario.id, username: usuario.username },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  return res.json({
    mensagem: 'Login realizado com sucesso',
    token
  });
});

module.exports = router;
