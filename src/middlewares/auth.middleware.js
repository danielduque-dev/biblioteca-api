const jwt      = require('jsonwebtoken');
const Usuario  = require('../models/usuario.model');

// ── Middleware 1: verificar token JWT en la cabecera ──────────────
const verificarToken = async (req, res, next) => {
  try {
    // El token debe llegar en la cabecera Authorization: Bearer <token>
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Acceso denegado. Token no proporcionado.',
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Adjuntar el usuario decodificado a la request
    req.usuario = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      ok: false,
      mensaje: 'Token inválido o expirado.',
    });
  }
};

// ── Middleware 2: verificar rol ───────────────────────────────────
// Uso: soloRol('administrador') o soloRol('administrador', 'docente')
const soloRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ ok: false, mensaje: 'No autenticado.' });
    }
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({
        ok: false,
        mensaje: `Acceso denegado. Se requiere rol: ${rolesPermitidos.join(' o ')}.`,
      });
    }
    next();
  };
};

module.exports = { verificarToken, soloRol };
