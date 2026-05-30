const mongoose = require('mongoose');

const inventarioSchema = new mongoose.Schema(
  {
    codigo: {
      type: String,
      required: [true, 'El código es obligatorio'],
      unique: true,
      trim: true,
    },
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
    },
    autor: {
      type: String,
      required: [true, 'El autor es obligatorio'],
      trim: true,
    },
    area: { type: String, trim: true },
    edicion: { type: String, trim: true },
    copias: { type: Number, default: 1, min: 0 },
    estado: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Estado',
      required: [true, 'El estado es obligatorio'],
    },
    marca: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Marca',
    },
    tipo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tipo',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inventario', inventarioSchema);
