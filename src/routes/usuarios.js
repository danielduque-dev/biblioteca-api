const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/usuariosController');
const { verificarToken, soloAdmin } = require('../middlewares/auth');

// Todas las rutas requieren token + rol administrador
router.use(verificarToken, soloAdmin);

router.get('/',     ctrl.listar);
router.get('/:id',  ctrl.obtener);
router.post('/',    ctrl.crear);
router.put('/:id',  ctrl.actualizar);
router.delete('/:id', ctrl.eliminar);

module.exports = router;
