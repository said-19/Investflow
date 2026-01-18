
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { sequelizeModel: User } = require('./userModel');
const { sequelizeModel: Asset } = require('./assetModel');

const UserPortfolio = sequelize.define('UserPortfolio', {
  user_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    primaryKey: true,
  },
  asset_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    primaryKey: true,
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
    defaultValue: 0
  },
  average_price: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
    defaultValue: 0,
  }
}, {
  tableName: 'user_portfolio',
  timestamps: true,
  underscored: true
});

User.hasMany(UserPortfolio, { foreignKey: 'user_id' });
UserPortfolio.belongsTo(User, { foreignKey: 'user_id', targetKey: 'id' });
Asset.hasMany(UserPortfolio, { foreignKey: 'asset_id' });
UserPortfolio.belongsTo(Asset, { foreignKey: 'asset_id', targetKey: 'id', as: 'asset' });

function toPlain(o) { return o?.get ? o.get({ plain: true }) : o; }

module.exports = {
  sequelizeModel: UserPortfolio,
  async create(data) {
    await sequelize.sync();
    const row = await UserPortfolio.create(data);
    return toPlain(row);
  },
  async find(where = {}, options = {}) {
    await sequelize.sync();
    const rows = await UserPortfolio.findAll({ where, ...options });
    return rows.map(toPlain);
  },
  async findOne(where = {}, options = {}) {
    await sequelize.sync();
    const row = await UserPortfolio.findOne({ where, ...options });
    return toPlain(row);
  },
  async updateOrCreate(data, transaction) {
    await sequelize.sync();
    const { userId, assetId, quantity, price } = data;

    // Chercher si l'utilisateur a déjà cet actif
    const existing = await UserPortfolio.findOne({
      where: { user_id: userId, asset_id: assetId },
      transaction
    });

    if (existing) {
      // Mettre à jour la quantité et le prix moyen
      const currentQuantity = Number(existing.quantity);
      const currentAvgPrice = Number(existing.average_price);
      const currentTotalValue = currentQuantity * currentAvgPrice;

      const newQuantity = Number(quantity);
      const newTotalValue = currentTotalValue + (newQuantity * Number(price));

      const updatedQuantity = currentQuantity + newQuantity;
      const updatedAvgPrice = updatedQuantity > 0 ? newTotalValue / updatedQuantity : 0;

      await existing.update({
        quantity: updatedQuantity,
        average_price: updatedAvgPrice
      }, { transaction });

      return toPlain(existing);
    } else {
      // Créer une nouvelle entrée
      const row = await UserPortfolio.create({
        user_id: userId,
        asset_id: assetId,
        quantity,
        average_price: price
      }, { transaction });

      return toPlain(row);
    }
  }
};
