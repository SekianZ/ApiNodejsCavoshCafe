const { validateRegister } = require('../requests/auth/registerRequest');
const { registerUser, loginUser } = require('../services/auth.service');

exports.register = async (req, res) => {
  try {
    const data = validateRegister(req.body);
    const { user, token } = await registerUser(data);
    res.status(201).json({ message: 'Usuario registrado', data: { user, token } });
  } catch (error) {
    res.status(error.status || 500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;
    const { user, token } = await loginUser({ correo, contrasena });
    res.json({ message: 'Inicio de sesión exitoso', data: { user, token } });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};
