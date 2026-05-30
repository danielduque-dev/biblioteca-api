require('dotenv').config();
const express = require('express');
const app     = express();

// ── Middlewares globales ───────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rutas ─────────────────────────────────────────────
const authRoutes        = require('./routes/auth');
const usuariosRoutes    = require('./routes/usuarios');
const inventariosRoutes = require('./routes/inventarios');
const crearRutas        = require('./routes/catalogo');

app.use('/api/auth',            authRoutes);
app.use('/api/usuarios',        usuariosRoutes);
app.use('/api/inventarios',     inventariosRoutes);
app.use('/api/marcas',          crearRutas('marcas'));
app.use('/api/tipos-equipos',   crearRutas('tipos_equipos'));
app.use('/api/estados-equipos', crearRutas('estados_equipos'));

// ── Ruta raíz (bienvenida) ─────────────────────────────
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Biblioteca IU Digital de Antioquia',
    version: '1.0.0',
    endpoints: {
      auth:           'POST /api/auth/login',
      usuarios:       '/api/usuarios',
      inventarios:    '/api/inventarios',
      marcas:         '/api/marcas',
      tiposEquipos:   '/api/tipos-equipos',
      estadosEquipos: '/api/estados-equipos',
    },
  });
});

// ── Ruta no encontrada ─────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// ── Iniciar servidor ───────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});
