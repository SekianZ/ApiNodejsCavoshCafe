const { z } = require('zod');

const registerSchema = z.object({
  nombre: z.string().min(3, 'El nombre es obligatorio'),
  correo: z.string().email('Correo inválido'),
  contrasena: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  telefono: z.string().optional(),
});

function validateRegister(data) {
  const result = registerSchema.safeParse(data);
  if (!result.success) {
    const errors = result.error.errors.map(e => e.message);
    const err = new Error(errors.join(', '));
    err.status = 422;
    throw err;
  }
  return result.data;
}

module.exports = { validateRegister };
