// middleware/auth.js
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'segredo_super_secreto_aqui'; // em produção, usar variável de ambiente

function autenticarToken(req, res, next) {
  const authHeader = req.headers['authorization']; // Ex: "Bearer token"
  if (!authHeader) {
    return res.status(401).json({ erro: 'Token não enviado' });
  }

  const partes = authHeader.split(' ');
  if (partes.length !== 2 || partes[0] !== 'Bearer') {
    return res.status(401).json({ erro: 'Formato do token inválido. Use: Bearer <token>' });
  }

  const token = partes[1];

  jwt.verify(token, JWT_SECRET, (err, usuarioDecodificado) => {
    if (err) {
      return res.status(403).json({ erro: 'Token inválido ou expirado' });
    }

    req.usuario = usuarioDecodificado;
    next();
  });
}

module.exports = { autenticarToken, JWT_SECRET };
