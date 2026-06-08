const express = require('express');
const router = express.Router();
const asistenciaController = require('../controllers/asistenciaController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/checkin', authMiddleware, asistenciaController.register);
router.get('/report', authMiddleware, asistenciaController.getReport);

module.exports = router;
