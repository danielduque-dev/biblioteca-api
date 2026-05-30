const db = require('../config/db');

// GET /api/inventarios  (admin y docente)
async function listar(req, res) {
  try {
    const [rows] = await db.query(`
      SELECT
        i.id, i.nombre, i.descripcion, i.serial,
        m.nombre  AS marca,
        t.nombre  AS tipo_equipo,
        e.nombre  AS estado,
        i.created_at
      FROM inventarios i
      LEFT JOIN marcas          m ON i.marca_id       = m.id
      LEFT JOIN tipos_equipos   t ON i.tipo_equipo_id = t.id
      LEFT JOIN estados_equipos e ON i.estado_id      = e.id
      ORDER BY i.id DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener inventarios' });
  }
}

// GET /api/inventarios/:id  (admin y docente)
async function obtener(req, res) {
  try {
    const [rows] = await db.query(`
      SELECT
        i.id, i.nombre, i.descripcion, i.serial,
        m.nombre  AS marca,
        t.nombre  AS tipo_equipo,
        e.nombre  AS estado,
        i.created_at
      FROM inventarios i
      LEFT JOIN marcas          m ON i.marca_id       = m.id
      LEFT JOIN tipos_equipos   t ON i.tipo_equipo_id = t.id
      LEFT JOIN estados_equipos e ON i.estado_id      = e.id
      WHERE i.id = ?
    `, [req.params.id]);

    if (rows.length === 0) return res.status(404).json({ error: 'Inventario no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener inventario' });
  }
}

// POST /api/inventarios  (solo admin)
async function crear(req, res) {
  const { nombre, descripcion, serial, marca_id, tipo_equipo_id, estado_id } = req.body;

  if (!nombre) return res.status(400).json({ error: 'El campo nombre es requerido' });

  try {
    const [result] = await db.query(
      `INSERT INTO inventarios (nombre, descripcion, serial, marca_id, tipo_equipo_id, estado_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, descripcion || null, serial || null, marca_id || null, tipo_equipo_id || null, estado_id || null]
    );
    res.status(201).json({ mensaje: 'Inventario creado', id: result.insertId, nombre });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'El serial ya existe en el inventario' });
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear inventario' });
  }
}

// PUT /api/inventarios/:id  (solo admin)
async function actualizar(req, res) {
  const { nombre, descripcion, serial, marca_id, tipo_equipo_id, estado_id } = req.body;

  const campos = [];
  const valores = [];

  if (nombre !== undefined)         { campos.push('nombre = ?');         valores.push(nombre); }
  if (descripcion !== undefined)    { campos.push('descripcion = ?');    valores.push(descripcion); }
  if (serial !== undefined)         { campos.push('serial = ?');         valores.push(serial); }
  if (marca_id !== undefined)       { campos.push('marca_id = ?');       valores.push(marca_id); }
  if (tipo_equipo_id !== undefined) { campos.push('tipo_equipo_id = ?'); valores.push(tipo_equipo_id); }
  if (estado_id !== undefined)      { campos.push('estado_id = ?');      valores.push(estado_id); }

  if (campos.length === 0) {
    return res.status(400).json({ error: 'No se enviaron campos para actualizar' });
  }

  valores.push(req.params.id);

  try {
    await db.query(`UPDATE inventarios SET ${campos.join(', ')} WHERE id = ?`, valores);
    res.json({ mensaje: 'Inventario actualizado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al actualizar inventario' });
  }
}

// DELETE /api/inventarios/:id  (solo admin)
async function eliminar(req, res) {
  try {
    await db.query('DELETE FROM inventarios WHERE id = ?', [req.params.id]);
    res.json({ mensaje: 'Inventario eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar inventario' });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
