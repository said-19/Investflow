const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Sequelize model definition for the `news` table
const News = sequelize.define('News', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  excerpt: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  source: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  author: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
  url: {
    type: DataTypes.STRING(512),
    allowNull: false,
  },
  image_url: {
    type: DataTypes.STRING(512),
    allowNull: true,
    field: 'image_url',
  },
  category: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'finance',
  },
  published_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'published_at',
  },
}, {
  tableName: 'news',
  underscored: true,
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});

function toPlain(row) {
  return row?.get ? row.get({ plain: true }) : row;
}

module.exports = {
  sequelizeModel: News,
  async findLatest(limit = 10) {
    await sequelize.sync();
    const rows = await News.findAll({
      order: [['published_at', 'DESC']],
      limit,
    });
    return rows.map(toPlain);
  },
  async findById(id) {
    await sequelize.sync();
    const row = await News.findByPk(id);
    return toPlain(row);
  },
  async create(data) {
    await sequelize.sync();
    const row = await News.create(data);
    return toPlain(row);
  },
};
