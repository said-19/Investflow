const AssetModel = require('../models/assetModel').sequelizeModel;
const createError = require('http-errors');

class MarketDataService {
  constructor() {
    this.subscribers = new Map();
    this.prices = new Map();
    this.simulationInterval = null;
  }

  // Initialize the price simulation
  async initialize() {
    console.log('Initializing market data simulation...');
    await this.loadInitialPrices();

    // Stop any existing simulation
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
    }

    // Start a new simulation
    this.simulationInterval = setInterval(() => {
      this.simulatePriceChanges();
    }, 5000); // Simulate every 5 seconds
  }

  async loadInitialPrices() {
    try {
      const assets = await AssetModel.findAll();
      assets.forEach(asset => {
        this.prices.set(asset.symbol, parseFloat(asset.currentPrice));
      });
      console.log('Initial prices loaded for simulation.');
    } catch (error) {
      console.error('Failed to load initial prices:', error);
    }
  }

  async simulatePriceChanges() {
    const symbols = Array.from(this.prices.keys());
    const trades = symbols.map(symbol => {
      const currentPrice = this.prices.get(symbol) || 100;
      const volatility = 0.05; // 5% volatility
      const changePercent = 2 * volatility * Math.random() - volatility;
      const newPrice = currentPrice * (1 + changePercent);
      return { s: symbol, p: parseFloat(newPrice.toFixed(2)) };
    });

    if (trades.length > 0) {
      await this.updatePrices(trades);
    }
  }

  // Get the current price of an asset
  async getPrice(symbol) {
    if (this.prices.has(symbol)) {
      return this.prices.get(symbol);
    }
    // If not in memory, try to get from DB as a fallback
    try {
      const asset = await AssetModel.findOne({ symbol });
      if (asset) {
        const price = parseFloat(asset.currentPrice);
        this.prices.set(symbol, price);
        return price;
      }
      throw createError(404, `Price not found for symbol ${symbol}`);
    } catch (error) {
      console.error(`Failed to get price for ${symbol}:`, error);
      throw createError(503, `Service unavailable while fetching price for ${symbol}.`);
    }
  }

  // Subscribe to price updates for a symbol
  subscribe(symbol, callback) {
    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, new Set());
    }
    this.subscribers.get(symbol).add(callback);

    // Immediately provide the current price
    this.getPrice(symbol)
      .then(price => callback(price))
      .catch(err => console.error(`Error providing initial price for ${symbol}:`, err));
  }

  // Unsubscribe from price updates
  unsubscribe(symbol, callback) {
    if (this.subscribers.has(symbol)) {
      this.subscribers.get(symbol).delete(callback);
      if (this.subscribers.get(symbol).size === 0) {
        this.subscribers.delete(symbol);
      }
    }
  }

  // Update prices and notify subscribers
  async updatePrices(trades) {
    for (const trade of trades) {
      const { s: symbol, p: price } = trade;
      this.prices.set(symbol, price);

      // Persist to DB
      try {
        await AssetModel.update({ current_price: price }, { where: { symbol: symbol } });
      } catch (error) {
        console.error(`Failed to update price for ${symbol} in DB:`, error);
      }

      if (this.subscribers.has(symbol)) {
        this.subscribers.get(symbol).forEach(callback => {
          try {
            callback(price);
          } catch (error) {
            console.error(`Error in price update callback for ${symbol}:`, error);
          }
        });
      }
    }
  }

  // Cleanup resources
  cleanup() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
    }
    this.subscribers.clear();
    this.prices.clear();
  }
}

// Create a singleton instance
const marketDataService = new MarketDataService();

module.exports = marketDataService;
