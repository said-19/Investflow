const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { validateToken } = require('../middleware/authMiddleware');

router.post('/', validateToken, orderController.createOrder);
router.get('/', validateToken, orderController.getOrders);

module.exports = router;