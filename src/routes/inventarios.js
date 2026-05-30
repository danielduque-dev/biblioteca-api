const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/inventariosController');
const { verificarToken, soloAdmin, adminODocente } = require('../middlewares/auth');

// Docente y admin pueden ver inventarios
router.get('/',     verificarToken, adminODocente, ctrl.listar);
router.get('/:id',  verificarToken, adminODocente, ctrl.obtener);

// Solo admin puede crear, editar y eliminar
router.post('/',      verificarToken, soloAdmin, ctrl.crear);
router.put('/:id',    verificarToken, soloAdmin, ctrl.actualizar);
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

module.exports = router;
