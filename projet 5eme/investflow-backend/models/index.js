const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// Modèles
const NewsModel = sequelize.define('News', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  excerpt: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  source: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  author: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  url: {
    type: DataTypes.STRING(512),
    allowNull: false
  },
  image_url: {
    type: DataTypes.STRING(512),
    allowNull: true
  },
  category: {
    type: DataTypes.STRING(50),
    defaultValue: 'finance'
  },
  published_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'news',
  timestamps: true,
  underscored: true
});

const UserModel = sequelize.define('User', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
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
  }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true
});

const AssetModel = sequelize.define('Asset', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  symbol: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  current_price: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false
  }
}, {
  tableName: 'assets',
  timestamps: true,
  underscored: true
});

const OrderModel = sequelize.define('Order', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: UserModel,
      key: 'id'
    }
  },
  symbol: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  side: {
    type: DataTypes.ENUM('BUY', 'SELL'),
    allowNull: false
  },
  quantity: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(18, 8),
    allowNull: false
  },
  total: {
    type: DataTypes.DECIMAL(20, 8),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('FILLED', 'PENDING', 'CANCELLED'),
    defaultValue: 'FILLED'
  }
}, {
  tableName: 'orders',
  timestamps: true,
  underscored: true
});

const TradingSignalModel = sequelize.define('TradingSignal', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: UserModel,
      key: 'id'
    }
  },
  asset_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false,
    references: {
      model: AssetModel,
      key: 'id'
    }
  },
  type: {
    type: DataTypes.ENUM('ACHAT', 'VENTE'),
    allowNull: false
  },
  price: {
    type: DataTypes.DECIMAL(18, 2),
    allowNull: false
  },
  confidence: {
    type: DataTypes.TINYINT.UNSIGNED,
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'trading_signals',
  timestamps: false
});

const ChatMessageModel = sequelize.define('ChatMessage', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  user_id: {
    type: DataTypes.BIGINT.UNSIGNED,
    allowNull: false
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'chat_messages',
  timestamps: false // created_at est géré manuellement
});

// Associations
ChatMessageModel.belongsTo(UserModel, {
  foreignKey: 'user_id',
  as: 'user'
});

UserModel.hasMany(ChatMessageModel, {
  foreignKey: 'user_id',
  as: 'messages'
});

OrderModel.belongsTo(UserModel, { foreignKey: 'user_id' });
UserModel.hasMany(OrderModel, { foreignKey: 'user_id' });

TradingSignalModel.belongsTo(UserModel, { foreignKey: 'user_id', as: 'user' });
TradingSignalModel.belongsTo(AssetModel, { foreignKey: 'asset_id', as: 'asset' });

module.exports = {
  User: UserModel,
  Asset: AssetModel,
  Order: OrderModel,
  ChatMessage: ChatMessageModel,
  TradingSignal: TradingSignalModel,
  News: NewsModel
};