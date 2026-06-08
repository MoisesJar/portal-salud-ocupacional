const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Trabajador = sequelize.define('Trabajador', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  dni: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
  },
  rol: {
    type: DataTypes.ENUM('Admin', 'Responsable', 'Trabajador'),
    defaultValue: 'Trabajador',
  }
});

module.exports = Trabajador;
