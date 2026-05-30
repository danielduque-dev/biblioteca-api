const db = require('../config/db');

// Fábrica: genera un controlador CRUD para tablas simples (nombre)
function crearControlador(tabla) {
  return {
    // GET /api/<tabla>
    async listar(req, res) {
      try {
        const [rows] = await db.query(`SELECT * FROM ${tabla} ORDER BY id DESC`);
        res.json(rows);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: `Error al obtener ${tabla}` });
      }
    },

    // GET /api/<tabla>/:id
    async obtener(req, res) {
      try {
        const [rows] = await db.query(`SELECT * FROM ${tabla} WHERE id = ?`, [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Registro no encontrado' });
        res.json(rows[0]);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: `Error al obtener registro de ${tabla}` });
      }
    },

    // POST /api/<tabla>  — solo admin
    async crear(req, res) {
      const { nombre } = req.body;
      if (!nombre) return res.status(400).json({ error: 'El campo nombre es requerido' });
      try {
        const [result] = await db.query(
          `INSERT INTO ${tabla} (nombre) VALUES (?)`,
          [nombre]
        );
        res.status(201).json({ mensaje: 'Registro creado', id: result.insertId, nombre });
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ error: 'Ya existe un registro con ese nombre' });
        }
        console.error(err);
        res.status(500).json({ error: `Error al crear registro en ${tabla}` });
      }
    },

    // PUT /api/<tabla>/:id  — solo admin
    async actualizar(req, res) {
      const { nombre } = req.body;
      if (!nombre) return res.status(400).json({ error: 'El campo nombre es requerido' });
      try {
        await db.query(`UPDATE ${tabla} SET nombre = ? WHERE id = ?`, [nombre, req.params.id]);
        res.json({ mensaje: 'Registro actualizado' });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: `Error al actualizar registro en ${tabla}` });
      }
    },

    // DELETE /api/<tabla>/:id  — solo admin
    async eliminar(req, res) {
      try {
        await db.query(`DELETE FROM ${tabla} WHERE id = ?`, [req.params.id]);
        res.json({ mensaje: 'Registro eliminado' });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: `Error al eliminar registro de ${tabla}` });
      }
    },
  };
}

module.exports = crearControlador;
