const express = require('express');
const router = express.Router();
const campanaController = require('../controllers/campanaController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', authMiddleware, campanaController.getAll);
router.post('/', authMiddleware, campanaController.create);

module.exports = router;
