const express = require('express');
const router = express.Router();
const trabajadorController = require('../controllers/trabajadorController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, trabajadorController.getAll);
router.post('/', authMiddleware, trabajadorController.create);

module.exports = router;
