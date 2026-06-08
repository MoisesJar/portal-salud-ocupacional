const campanaController = {
  getAll: async (req, res) => {
    res.json({ message: 'Obtener todas las campañas' });
  },
  create: async (req, res) => {
    res.json({ message: 'Campaña programada' });
  }
};

module.exports = campanaController;
