
const { sequelizeModel: User } = require('../models/userModel');
const Order = require('../models/orderModel');

// GET /api/balance
exports.getBalance = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.userId || req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // Récupérer l'utilisateur et son solde actuel
    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Return the balance directly from the user record
    const balance = Number(user.balance);

    return res.json({ balance });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch balance', error: err.message });
  }
};
