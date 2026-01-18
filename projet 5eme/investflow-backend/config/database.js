const { Sequelize } = require('sequelize');

// Priorité à une URL unique si fournie, sinon construction depuis les variables séparées
const {
  MYSQL_URL,
  MYSQL_HOST = '127.0.0.1',
  MYSQL_PORT = '3306',
  MYSQL_DB = 'investflow',
  MYSQL_USER = 'investflow_user',
  MYSQL_PASSWORD = 'strong_password'
} = process.env;

let sequelize;
if (MYSQL_URL) {
  sequelize = new Sequelize(MYSQL_URL, {
    dialect: 'mysql',
    logging: false,
  });
} else {
  sequelize = new Sequelize(MYSQL_DB, MYSQL_USER, MYSQL_PASSWORD, {
    host: MYSQL_HOST,
    port: Number(MYSQL_PORT),
    dialect: 'mysql',
    logging: false,
  });
}

module.exports = sequelize;
