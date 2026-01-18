const express = require('express');
const router = express.Router();
const { validateToken } = require('../middleware/authMiddleware');
const communityController = require('../controllers/communityController');

// Routes pour les messages
router.post('/messages', validateToken, communityController.saveMessage);
router.get('/messages/recent', validateToken, communityController.getRecentMessages);

// Routes pour les signaux
router.post('/signals', validateToken, communityController.createSignal);
router.get('/signals/recent', validateToken, communityController.getRecentSignals);

module.exports = router;