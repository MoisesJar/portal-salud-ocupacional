const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Campana = sequelize.define('Campana', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  fechaInicio: {
    type: DataTypes.DATE,
  },
  fechaFin: {
    type: DataTypes.DATE,
  },
  estado: {
    type: DataTypes.ENUM('Programada', 'En curso', 'Finalizada'),
    defaultValue: 'Programada',
  }
});

module.exports = Campana;
