
const express = require('express');
const router = express.Router();
const { getPortfolio, getAssetInPortfolio } = require('../controllers/portfolioController');
const { validateToken } = require('../middleware/authMiddleware');

// Route pour récupérer le portefeuille complet de l'utilisateur
router.get('/', validateToken, getPortfolio);

// Route pour récupérer une position spécifique dans le portefeuille
router.get('/:symbol', validateToken, getAssetInPortfolio);

module.exports = router;
