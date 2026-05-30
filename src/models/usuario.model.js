const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    // Contraseña encriptada con bcrypt antes de guardar
    password: {
      type: String,
      required: [true, 'La contraseña es obligatoria'],
      minlength: [6, 'La contraseña debe tener mínimo 6 caracteres'],
      select: false, // no se devuelve en las consultas por defecto
    },
    // Roles permitidos: administrador | docente
    rol: {
      type: String,
      enum: {
        values: ['administrador', 'docente'],
        message: 'El rol debe ser administrador o docente',
      },
      default: 'docente',
    },
  },
  { timestamps: true }
);

// ── Hook: encriptar contraseña antes de guardar ───────────────────
usuarioSchema.pre('save', async function (next) {
  // Solo encriptar si el campo fue modificado
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// ── Método: comparar contraseña ingresada con la almacenada ───────
usuarioSchema.methods.compararPassword = async function (passwordIngresada) {
  return bcrypt.compare(passwordIngresada, this.password);
};

module.exports = mongoose.model('Usuario', usuarioSchema);
