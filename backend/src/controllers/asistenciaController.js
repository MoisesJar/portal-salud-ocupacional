const asistenciaController = {
  register: async (req, res) => {
    res.json({ message: 'Asistencia registrada' });
  },
  getReport: async (req, res) => {
    res.json({ message: 'Reporte de asistencia' });
  }
};

module.exports = asistenciaController;
