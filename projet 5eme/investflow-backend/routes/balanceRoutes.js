
const express = require('express');
const router = express.Router();
const { getBalance } = require('../controllers/balanceController');
const { validateToken } = require('../middleware/authMiddleware');

// Route pour récupérer le solde de l'utilisateur
router.get('/', validateToken, getBalance);

module.exports = router;
