
const UserPortfolio = require('../models/userPortfolioModel');
const Asset = require('../models/assetModel');

// GET /api/portfolio
exports.getPortfolio = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.userId || req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    // Récupérer tous les actifs du portefeuille de l'utilisateur
    const portfolio = await UserPortfolio.find(
      { user_id: Number(userId) },
      {
        include: [{
          model: Asset.sequelizeModel,
          as: 'asset',
          attributes: ['symbol', 'name', 'current_price']
        }]
      }
    );

    // Calculer la valeur totale du portefeuille
    let totalValue = 0;
    const portfolioWithValues = portfolio.map(item => {
      const quantity = Number(item.quantity);
      const currentPrice = Number(item.asset?.current_price || 0);
      const value = quantity * currentPrice;
      totalValue += value;

      return {
        ...item,
        currentValue: value,
        currentPrice: currentPrice
      };
    });

    return res.json({
      portfolio: portfolioWithValues,
      totalValue: totalValue.toFixed(2)
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch portfolio', error: err.message });
  }
};

// GET /api/portfolio/:symbol
exports.getAssetInPortfolio = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.userId || req.user?.id;
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });

    const { symbol } = req.params;
    if (!symbol) return res.status(400).json({ message: 'Symbol is required' });

    // Récupérer l'actif
    const asset = await Asset.findOne({ symbol });
    if (!asset) return res.status(404).json({ message: 'Asset not found' });

    // Récupérer la position de l'utilisateur sur cet actif
    const position = await UserPortfolio.findOne(
      { 
        user_id: Number(userId), 
        asset_id: Number(asset.id) 
      },
      {
        include: [{
          model: Asset.sequelizeModel,
          as: 'asset',
          attributes: ['symbol', 'name', 'current_price']
        }]
      }
    );

    if (!position) {
      return res.json({
        symbol,
        quantity: 0,
        averagePrice: 0,
        currentValue: 0,
        currentPrice: asset.current_price
      });
    }

    const quantity = Number(position.quantity);
    const currentPrice = Number(position.asset?.current_price || 0);
    const value = quantity * currentPrice;

    return res.json({
      symbol: position.asset.symbol,
      name: position.asset.name,
      quantity: quantity,
      averagePrice: Number(position.average_price),
      currentValue: value,
      currentPrice: currentPrice
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch asset in portfolio', error: err.message });
  }
};
