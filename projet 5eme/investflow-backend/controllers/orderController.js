const Order = require('../models/orderModel');
const Asset = require('../models/assetModel');
const { sequelizeModel: User } = require('../models/userModel');
const sequelize = require('../config/database');
const UserPortfolio = require('../models/userPortfolioModel');
const marketDataService = require('../services/marketDataService');

// POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.userId || req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const { symbol, side, quantity, orderType = 'MARKET', price } = req.body;
    if (!symbol || !side || !quantity) {
      return res.status(400).json({ message: 'Missing fields' });
    }

    const asset = await Asset.findOne({ symbol });
    if (!asset) return res.status(404).json({ message: 'Unknown symbol' });

    let execPrice = price;
    if (orderType === 'MARKET' || !execPrice) {
      const market = await marketDataService.getPrice(symbol);
      if (market === null) return res.status(404).json({ message: 'Price not available for symbol' });
      execPrice = market;
    }

    const qty = Number(quantity);
    const total = Number((Number(execPrice) * qty).toFixed(2));

    const OrderModel = require('../models/orderModel').sequelizeModel;

    // Transaction pour garantir la cohérence solde/portefeuille/ordre
    await sequelize.transaction(async (t) => {
      // Charger l'utilisateur pour mise à jour du solde
      const user = await User.findByPk(Number(userId), { transaction: t, lock: t.LOCK.UPDATE });
      if (!user) throw new Error('User not found');

      if (side === 'BUY') {
        if (Number(user.balance) < total) {
          throw new Error('Insufficient balance');
        }
        // Débiter le solde
        user.balance = Number((Number(user.balance) - total).toFixed(2));
        await user.save({ transaction: t });
        // Augmenter la position
        await UserPortfolio.updateOrCreate({
          userId: Number(userId),
          assetId: Number(asset.id),
          quantity: qty,
          price: Number(execPrice)
        }, t);
      } else if (side === 'SELL') {
        // Vérifier la position existante
        const position = await UserPortfolio.sequelizeModel.findOne({
          where: { user_id: Number(userId), asset_id: Number(asset.id) },
          transaction: t,
          lock: t.LOCK.UPDATE
        });
        const currentQty = Number(position?.quantity || 0);
        if (currentQty < qty) {
          throw new Error('Insufficient asset quantity');
        }
        // Créditer le solde
        user.balance = Number((Number(user.balance) + total).toFixed(2));
        await user.save({ transaction: t });
        // Réduire la position (quantité négative)
        await UserPortfolio.updateOrCreate({
          userId: Number(userId),
          assetId: Number(asset.id),
          quantity: -qty,
          price: Number(execPrice)
        }, t);
      } else {
        throw new Error('Invalid side');
      }

      // Créer l'ordre rempli
      const order = await OrderModel.create({
        userId: Number(userId),
        assetId: Number(asset.id),
        symbol,
        side,
        quantity: qty,
        orderType,
        price: Number(execPrice),
        status: 'filled',
        total,
      }, { transaction: t });

      // Réponse formatée
      const plain = order.get({ plain: true });
      const formattedOrder = {
        ...plain,
        userId: plain.user_id,
        assetId: plain.asset_id,
        orderType: plain.order_type,
        createdAt: plain.created_at,
        updatedAt: plain.updated_at
      };

      res.status(201).json(formattedOrder);
    });
  } catch (err) {
    const status = (err.message === 'Insufficient balance' || err.message === 'Insufficient asset quantity' || err.message === 'Invalid side') ? 400 : 500;
    return res.status(status).json({ message: 'Failed to create order', error: err.message });
  }
};

// GET /api/orders
exports.getMyOrders = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.userId || req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const OrderModel = require('../models/orderModel').sequelizeModel;
    const orders = await OrderModel.findAll({
      where: { user_id: Number(userId) },
      order: [['created_at', 'DESC']]
    });

    // Transformer les résultats pour correspondre au format attendu par le frontend
    const formattedOrders = orders.map(order => {
      const plain = order.get({ plain: true });
      return {
        ...plain,
        createdAt: plain.created_at,
        updatedAt: plain.updated_at
      };
    });

    return res.json(formattedOrders);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
};
