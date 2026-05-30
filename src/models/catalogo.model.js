const mongoose = require('mongoose');

// ── Estado de equipo/material ─────────────────────────────────────
const estadoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del estado es obligatorio'],
      unique: true,
      trim: true,
    },
    descripcion: { type: String, trim: true },
  },
  { timestamps: true }
);

// ── Marca ─────────────────────────────────────────────────────────
const marcaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la marca es obligatorio'],
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// ── Tipo de equipo/material ───────────────────────────────────────
const tipoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre del tipo es obligatorio'],
      unique: true,
      trim: true,
    },
    descripcion: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = {
  Estado: mongoose.model('Estado', estadoSchema),
  Marca:  mongoose.model('Marca',  marcaSchema),
  Tipo:   mongoose.model('Tipo',   tipoSchema),
};
