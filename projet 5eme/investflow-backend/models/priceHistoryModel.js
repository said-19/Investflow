const { PriceHistory } = require('./index');
const sequelize = require('../config/database');
const AssetModel = require('./assetModel'); // Import AssetModel

function toPlain(p) {
  return p?.get ? p.get({ plain: true }) : p;
}

module.exports = {
  sequelizeModel: PriceHistory,

  async create(data) {
    const row = await PriceHistory.create(data);
    return toPlain(row);
  },

  async findByAssetId(assetId, limit = 100) {
    const rows = await PriceHistory.findAll({
      where: { asset_id: assetId },
      order: [['timestamp', 'DESC']],
      limit: limit
    });
    return rows.map(row => toPlain(row)).reverse(); // Return oldest first
  },

  async getLatestPrice(assetId) {
    const row = await PriceHistory.findOne({
      where: { asset_id: assetId },
      order: [['timestamp', 'DESC']]
    });
    return row ? toPlain(row) : null;
  },

  async bulkCreate(prices) {
    const rows = await PriceHistory.bulkCreate(prices);
    return rows.map(row => toPlain(row));
  }, // Added comma here

  async getLatestPriceBySymbol(symbol) {
    const asset = await AssetModel.findOne({ where: { symbol } });
    if (!asset) return null;
    const row = await PriceHistory.findOne({
      where: { asset_id: asset.id },
      order: [['timestamp', 'DESC']]
    });
    return row ? toPlain(row) : null;
  }
};
