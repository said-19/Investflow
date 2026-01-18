const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = require('./config/database');
const AssetModel = require('./models/assetModel').sequelizeModel;
const marketDataService = require('./services/marketDataService');
const newsService = require('./services/newsService');

const app = express();
const server = http.createServer(app);

// CORS
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  },
  transports: ['websocket', 'polling']
});

io.on('connection', (socket) => {
  console.log('A user connected to Socket.IO');

  // When a client wants to subscribe to an asset
  socket.on('subscribe', (symbol) => {
    console.log(`Client subscribed to ${symbol}`);
    marketDataService.subscribe(symbol, (price) => {
      // Broadcast the price update to all clients
      io.emit('priceUpdate', { symbol, price });
    });
  });

  // When a client wants to unsubscribe
  socket.on('unsubscribe', (symbol) => {
    console.log(`Client unsubscribed from ${symbol}`);
    // In a real app, you'd manage callbacks properly, but for now this is illustrative
  });

  socket.on('disconnect', () => {
    console.log('User disconnected from Socket.IO');
  });
});

app.use(express.json());

async function ensureSampleData() {
  const count = await AssetModel.count();
  if (count > 0) return;
  await AssetModel.bulkCreate([
    { symbol: 'APL', name: 'AlphaTech Ltd', currentPrice: 152.35 },
    { symbol: 'CRP', name: 'CryptoPrime', currentPrice: 30215.12 },
    { symbol: 'OBL', name: 'ObliCorp Bond', currentPrice: 101.75 },
    { symbol: 'ENE', name: 'Energia SA', currentPrice: 68.44 },
    { symbol: 'FIN', name: 'FinServe Inc', currentPrice: 44.21 },
    { symbol: 'IDX', name: 'Index 500 ETF', currentPrice: 413.57 },
  ]);
  console.log('Sample assets inserted (MySQL)');
}

async function ensureNewsData() {
  const News = require('./models/newsModel');
  const count = await News.sequelizeModel.count();
  if (count > 0) {
    console.log(`📰 ${count} articles already in database. Skipping import.`);
    return;
  }
  
  // Tenter d'importer depuis News API, sinon utiliser les données de démo
  console.log('Initializing news data...');
  const importedCount = await newsService.importNewsFromAPI();
  if (importedCount > 0) {
    console.log(`✅ Successfully initialized news data with ${importedCount} articles.`);
  } else {
    console.warn('Could not initialize news data. The news table is empty.');
  }
}

async function bootstrap() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('MySQL connection established and models synchronized');

    await marketDataService.initialize();
    await ensureSampleData();
    await ensureNewsData();

    // Routes API
    app.use('/api/auth', require('./routes/authRoutes'));
    app.use('/api/assets', require('./routes/assetRoutes'));
    app.use('/api/orders', require('./routes/orderRoutes'));
    app.use('/api/community', require('./routes/communityRoutes'));
    app.use('/api/news', require('./routes/newsRoutes'));
    app.use('/api/balance', require('./routes/balanceRoutes'));
    app.use('/api/portfolio', require('./routes/portfolioRoutes'));
    
    // Route pour récupérer le prix d'un actif
    app.get('/api/market/price/:symbol', async (req, res, next) => {
      try {
        const { symbol } = req.params;
        const price = await marketDataService.getPrice(symbol);
        res.json({ symbol, price });
      } catch (error) {
        next(error);
      }
    });

    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

bootstrap();

module.exports = app;
