const express = require('express');
const router = express.Router();
const shoeController = require('../controllers/shoeController');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, shoeController.getShoes);
router.post('/', authenticateToken, shoeController.createShoe);
router.delete('/:id', authenticateToken, shoeController.deleteShoe);

module.exports = router;
