const express = require('express');
const crearControlador = require('../controllers/catalogoController');
const { verificarToken, soloAdmin, adminODocente } = require('../middlewares/auth');

// Genera rutas para: marcas, tipos_equipos, estados_equipos
function crearRutas(tabla) {
  const router = express.Router();
  const ctrl   = crearControlador(tabla);

  // Cualquier usuario autenticado puede ver (GET)
  router.get('/',     verificarToken, adminODocente, ctrl.listar);
  router.get('/:id',  verificarToken, adminODocente, ctrl.obtener);

  // Solo admin puede crear, editar, eliminar
  router.post('/',      verificarToken, soloAdmin, ctrl.crear);
  router.put('/:id',    verificarToken, soloAdmin, ctrl.actualizar);
  router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

  return router;
}

module.exports = crearRutas;
