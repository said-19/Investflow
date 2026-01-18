const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Middleware d'authentification unifié (compatible Sequelize)
const requireAuth = async (req, res, next) => {
  const bearer = req.header('Authorization');
  const token = (bearer && bearer.startsWith('Bearer '))
    ? bearer.replace('Bearer ', '')
    : req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded && decoded.userId) {
      try {
        const user = await User.findById(decoded.userId);
        if (user) {
          // Supprimer le mot de passe si présent
          if (user.password) delete user.password;
          req.user = user;
        } else {
          req.user = { userId: decoded.userId };
        }
      } catch (err) {
        req.user = { userId: decoded.userId };
      }
    } else {
      req.user = decoded;
    }

    next();
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
};

module.exports = { validateToken: requireAuth };
