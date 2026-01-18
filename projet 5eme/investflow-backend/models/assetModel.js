const { Asset } = require('./index');
const sequelize = require('../config/database');

function toPlain(a) {
  return a?.get ? a.get({ plain: true }) : a;
}

module.exports = {
  sequelizeModel: Asset,

  async find() {
    const rows = await Asset.findAll();
    return rows.map(asset => {
      const plain = toPlain(asset);
      // Convertir current_price en currentPrice pour la cohérence avec le frontend
      if (plain.current_price) {
        plain.currentPrice = plain.current_price;
      }
      return plain;
    });
  },

  async create(data) {
    const row = await Asset.create(data);
    return toPlain(row);
  },

  async findOne(where) {
    const row = await Asset.findOne({ where });
    const plain = toPlain(row);
    // Convertir current_price en currentPrice pour la cohérence avec le frontend
    if (plain.current_price) {
      plain.currentPrice = plain.current_price;
    }
    return plain;
  }
};
