const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders } = require('../controllers/orderController');
const { validateToken } = require('../middleware/authMiddleware');

router.post('/', validateToken, createOrder);
router.get('/', validateToken, getMyOrders);

module.exports = router;
