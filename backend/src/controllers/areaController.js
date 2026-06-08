const areaController = {
  getAll: async (req, res) => {
    res.json({ message: 'Obtener todas las áreas' });
  },
  create: async (req, res) => {
    res.json({ message: 'Área creada' });
  }
};

module.exports = areaController;
