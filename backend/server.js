require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Importar rutas
const authRoutes = require('./src/routes/authRoutes');
const areaRoutes = require('./src/routes/areaRoutes');
const trabajadorRoutes = require('./src/routes/trabajadorRoutes');
const campanaRoutes = require('./src/routes/campanaRoutes');
const asistenciaRoutes = require('./src/routes/asistenciaRoutes');

// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/areas', areaRoutes);
app.use('/api/trabajadores', trabajadorRoutes);
app.use('/api/campanas', campanaRoutes);
app.use('/api/asistencias', asistenciaRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
