const trabajadorController = {
  getAll: async (req, res) => {
    res.json({ message: 'Obtener todos los trabajadores' });
  },
  create: async (req, res) => {
    res.json({ message: 'Trabajador creado' });
  }
};

module.exports = trabajadorController;
