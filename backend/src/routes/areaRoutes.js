const express = require('express');
const router = express.Router();
const areaController = require('../controllers/areaController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, areaController.getAll);
router.post('/', authMiddleware, areaController.create);

module.exports = router;
