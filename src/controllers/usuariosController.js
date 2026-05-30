const bcrypt = require('bcryptjs');
const db     = require('../config/db');

// GET /api/usuarios  (solo admin)
async function listar(req, res) {
  try {
    const [rows] = await db.query(
      'SELECT id, nombre, email, rol, created_at FROM usuarios ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
}

// GET /api/usuarios/:id  (solo admin)
async function obtener(req, res) {
  try {
    const [rows] = await db.query(
      'SELECT id, nombre, email, rol, created_at FROM usuarios WHERE id = ?',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
}

// POST /api/usuarios  (solo admin)
async function crear(req, res) {
  const { nombre, email, password, rol } = req.body;

  if (!nombre || !email || !password || !rol) {
    return res.status(400).json({ error: 'Nombre, email, password y rol son requeridos' });
  }

  const rolesValidos = ['administrador', 'docente'];
  if (!rolesValidos.includes(rol)) {
    return res.status(400).json({ error: 'Rol inválido. Use: administrador o docente' });
  }

  try {
    // Encriptar contraseña con bcrypt (10 rondas de salt)
    const hash = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
      [nombre, email, hash, rol]
    );

    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      id: result.insertId,
      nombre,
      email,
      rol,
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
}

// PUT /api/usuarios/:id  (solo admin)
async function actualizar(req, res) {
  const { nombre, email, password, rol } = req.body;

  try {
    // Si viene nueva contraseña, la encriptamos
    let hash = undefined;
    if (password) {
      hash = await bcrypt.hash(password, 10);
    }

    const campos = [];
    const valores = [];

    if (nombre)   { campos.push('nombre = ?');   valores.push(nombre); }
    if (email)    { campos.push('email = ?');    valores.push(email); }
    if (hash)     { campos.push('password = ?'); valores.push(hash); }
    if (rol)      { campos.push('rol = ?');      valores.push(rol); }

    if (campos.length === 0) {
      return res.status(400).json({ error: 'No se enviaron campos para actualizar' });
    }

    valores.push(req.params.id);

    await db.query(
      `UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`,
      valores
    );

    res.json({ mensaje: 'Usuario actualizado exitosamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
}

// DELETE /api/usuarios/:id  (solo admin)
async function eliminar(req, res) {
  try {
    await db.query('DELETE FROM usuarios WHERE id = ?', [req.params.id]);
    res.json({ mensaje: 'Usuario eliminado exitosamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
