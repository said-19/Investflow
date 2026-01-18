const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateToken } = require('../middleware/authMiddleware');

// Inscription
router.post('/register', authController.register);

// Connexion
router.post('/login', authController.login);

// Récupérer le profil utilisateur courant
router.get('/me', validateToken, authController.getMe);

// Vérification du token
router.get('/verify', validateToken, (req, res) => {
    const userId = req.user._id || req.user.userId || req.user.id;
    res.status(200).json({ valid: true, userId });
});

module.exports = router;
