const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  balance: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 10000.00, // Default balance
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'users',
  timestamps: false,
  underscored: true,
});

module.exports = {
  sequelizeModel: User,

  async findOne(where) {
    const user = await User.findOne({ where });
    if (!user) return null;
    const plainUser = user.get({ plain: true });
    plainUser._id = plainUser.id; // Pour la compatibilité
    return plainUser;
  },

  async create(data) {
    const user = await User.create(data);
    const plainUser = user.get({ plain: true });
    plainUser._id = plainUser.id; // Pour la compatibilité
    return plainUser;
  },

  async findById(id) {
    return this.findOne({ id });
  },
};
