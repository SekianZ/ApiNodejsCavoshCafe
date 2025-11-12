const prisma = require('../lib/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser({ nombre, correo, contrasena, telefono }) {
  const existing = await prisma.users.findUnique({ where: { correo } });
  if (existing) throw new Error('El correo ya está registrado');

  const hash = await bcrypt.hash(contrasena, 10);

  const user = await prisma.users.create({
    data: {
      nombre,
      correo,
      contrasena: hash,
      telefono,
      created_at: new Date(),
      updated_at: new Date(),
    },
  });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { user, token };
}

async function loginUser({ correo, contrasena }) {
  const user = await prisma.users.findUnique({ where: { correo } });
  if (!user) throw new Error('Credenciales inválidas');

  const valid = await bcrypt.compare(contrasena, user.contrasena);
  if (!valid) throw new Error('Credenciales inválidas');

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { user, token };
}

module.exports = { registerUser, loginUser };
