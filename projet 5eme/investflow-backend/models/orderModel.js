const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { sequelizeModel: User } = require('./userModel');
const { sequelizeModel: Asset } = require('./assetModel');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'user_id'
  },
  assetId: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    field: 'asset_id'
  },
  symbol: {
    type: DataTypes.STRING(16),
    allowNull: false,
  },
  side: {
    type: DataTypes.ENUM('BUY', 'SELL'),
    allowNull: false,
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false,
  },
  orderType: {
    type: DataTypes.ENUM('MARKET', 'LIMIT'),
    allowNull: false,
    defaultValue: 'MARKET',
    field: 'order_type'
  },
  price: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('filled', 'pending', 'rejected'),
    allowNull: false,
    defaultValue: 'filled',
  },
  total: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false,
  },
}, {
  tableName: 'orders',
  underscored: true,
  timestamps: true,
});

User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });
Asset.hasMany(Order, { foreignKey: 'assetId' });
Order.belongsTo(Asset, { foreignKey: 'assetId' });

function toPlain(o) { return o?.get ? o.get({ plain: true }) : o; }

module.exports = {
  sequelizeModel: Order,
  async create(data) {
    await sequelize.sync();
    const row = await Order.create(data);
    return toPlain(row);
  },
  async find(where = {}, options = {}) {
    await sequelize.sync();
    const rows = await Order.findAll({ where, ...options });
    return rows.map(toPlain);
  }
};
