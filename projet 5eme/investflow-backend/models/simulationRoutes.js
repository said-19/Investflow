const express = require('express');
const router = express.Router();
const simulationController = require('../controllers/simulationController');
const { validateToken } = require('../middleware/authMiddleware');

// GET /api/simulations - Récupérer toutes les simulations
router.get('/', validateToken, simulationController.getSimulations);

// POST /api/simulations/start - Démarrer une simulation
router.post('/start', validateToken, simulationController.startSimulation);

module.exports = router;