const axios = require('axios');
const WebSocket = require('ws');
const createError = require('http-errors');
const AssetModel = require('../models/assetModel'); // Import AssetModel
const PriceHistoryModel = require('../models/priceHistoryModel'); // Import PriceHistoryModel

const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY;
const USE_SIMULATED_PRICES = process.env.USE_SIMULATED_PRICES === 'true';
const PRICE_UPDATE_INTERVAL = process.env.PRICE_UPDATE_INTERVAL || 30000; // 30 seconds by default
const VOLATILITY_FACTOR = parseFloat(process.env.VOLATILITY_FACTOR) || 0.02; // 2% volatility by default
const TREND_STRENGTH = parseFloat(process.env.TREND_STRENGTH) || 0.001; // 0.1% trend strength by default

class MarketDataService {
  constructor() {
    this.subscribers = new Map();
    // this.prices = new Map(); // Prices will now be fetched from PriceHistoryModel
    this.ws = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.subscribedSymbols = new Set();
    this.priceUpdateTimer = null;
    this.priceTrends = new Map(); // Store trend direction for each symbol
  }

  // Initialiser la connexion WebSocket pour les mises à jour en temps réel
  async initializeWebSocket() {
    if (!FINNHUB_API_KEY) {
      console.warn('FINNHUB_API_KEY not configured. Real-time price updates are disabled.');
      return;
    }

    try {
      this.ws = new WebSocket(`wss://ws.finnhub.io?token=${FINNHUB_API_KEY}`);

      this.ws.on('open', () => {
        console.log('Connected to Finnhub WebSocket.');
        this.reconnectAttempts = 0;
        // Re-subscribe to all previously subscribed symbols
        this.subscribedSymbols.forEach(symbol => this.ws.send(JSON.stringify({ 'type': 'subscribe', 'symbol': symbol })));
      });

      this.ws.on('message', (data) => {
        const message = JSON.parse(data);
        if (message.type === 'trade') {
          this.updatePrices(message.data);
        }
      });

      this.ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        this.reconnect();
      });

      this.ws.on('close', () => {
        console.log('WebSocket connection closed');
        this.reconnect();
      });
    } catch (error) {
      console.error('Failed to initialize WebSocket:', error);
      this.reconnect();
    }
  }

  // Récupérer le prix actuel d'un actif
  async getPrice(symbol) {
    try {
      // Try to get the latest price from our database
      const latestPriceEntry = await PriceHistoryModel.getLatestPriceBySymbol(symbol);
      if (latestPriceEntry) {
        return parseFloat(latestPriceEntry.price);
      }

      // If not in DB, fetch from API or generate simulated price
      let price;

      if (USE_SIMULATED_PRICES) {
        // Generate a simulated initial price
        price = 100 + Math.random() * 900; // Random price between 100-1000
      } else {
        // Si la clé API n'est pas configurée, retourner un prix par défaut ou une erreur contrôlée.
        if (!FINNHUB_API_KEY) {
          console.warn(`FINNHUB_API_KEY is not set. Cannot fetch price for ${symbol}.`);
          // Lancer une erreur 404 (Not Found) ou 503 (Service Unavailable) est plus approprié qu'une 500.
          throw createError(503, 'Market data service is not available due to missing API key.');
        }

        // Fetch from Finnhub API
        const response = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
        price = parseFloat(response.data.c); // 'c' is the current price in Finnhub's response
      }

      // Store the fetched price in PriceHistory
      const asset = await AssetModel.findOne({ where: { symbol } });
      if (asset) {
        await PriceHistoryModel.create({
          asset_id: asset.id,
          price: price,
          timestamp: new Date()
        });
      }
      return price;
    } catch (error) {
      console.error(`Failed to get price for ${symbol}:`, error);
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        const { status, data } = error.response;
        console.error(`Finnhub API responded with status ${status}:`, data);
        // Propagate a more informative error
        throw createError(status, `Failed to get price for ${symbol} from Finnhub.`);
      }
      // Pour les autres erreurs (réseau, etc.), lancer une erreur Service Unavailable.
      throw createError(503, `Failed to get price for ${symbol}. The external service may be unavailable.`);
    }
  }

  // Récupérer les prix historiques d'un actif
  async getHistoricalPrices(symbol, resolution = 'D', from, to) {
    if (!FINNHUB_API_KEY) {
      console.warn(`FINNHUB_API_KEY is not set. Cannot fetch historical prices for ${symbol}.`);
      throw createError(503, 'Market data service is not available due to missing API key.');
    }
    try {
      const response = await axios.get(`https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`);
      if (response.data.s === 'no_data') {
        return [];
      }
      // Finnhub returns 'c' (close prices), 'h' (high), 'l' (low), 'o' (open), 't' (timestamp), 'v' (volume)
      const historicalData = response.data.t.map((timestamp, index) => ({
        time: new Date(timestamp * 1000).toISOString(),
        open: response.data.o[index],
        high: response.data.h[index],
        low: response.data.l[index],
        close: response.data.c[index],
        volume: response.data.v[index],
      }));
      return historicalData;
    } catch (error) {
      console.error(`Failed to get historical prices for ${symbol}:`, error);
      if (error.response) {
        const { status, data } = error.response;
        console.error(`Finnhub API responded with status ${status}:`, data);
        throw createError(status, `Failed to get historical prices for ${symbol} from Finnhub.`);
      }
      throw createError(503, `Failed to get historical prices for ${symbol}. The external service may be unavailable.`);
    }
  }

  // S'abonner aux mises à jour de prix pour un symbole
  subscribe(symbol, callback) {
    if (!this.ws) return;

    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, new Set());
      // Subscribe on the WebSocket connection if it's a new symbol
      if (!this.subscribedSymbols.has(symbol) && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify({ 'type': 'subscribe', 'symbol': symbol }));
        this.subscribedSymbols.add(symbol);
      } else if (this.ws && this.ws.readyState !== WebSocket.OPEN) {
        console.warn(`WebSocket not open, deferring subscription for ${symbol}`);
        // Optionally, queue subscriptions to be sent on 'open' event
      }
    }
    this.subscribers.get(symbol).add(callback);

    this.getPrice(symbol).catch(console.error);
  }

  // Se désabonner des mises à jour de prix
  unsubscribe(symbol, callback) {
    if (this.subscribers.has(symbol)) {
      this.subscribers.get(symbol).delete(callback);
      if (this.subscribers.get(symbol).size === 0) {
        this.subscribers.delete(symbol);
        // Unsubscribe from the WebSocket if no more callbacks for this symbol
        if (this.ws && this.subscribedSymbols.has(symbol)) {
          this.ws.send(JSON.stringify({ 'type': 'unsubscribe', 'symbol': symbol }));
          this.subscribedSymbols.delete(symbol);
        }
      }
    }
  }

  // Mettre à jour les prix et notifier les abonnés
  async updatePrices(trades) { // Made the function async
    for (const trade of trades) {
      const { s: symbol, p: price } = trade; // s: symbol, p: price

      // Find the asset by symbol to get its ID
      const asset = await AssetModel.findOne({ where: { symbol } }); // Added where clause
      if (asset) {
        // Update the price in the PriceHistoryModel
        await AssetModel.updateCurrentPrice(asset.id, price);
      } else {
        console.warn(`Asset with symbol ${symbol} not found in database. Cannot store price history.`);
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

  // Reconnexion en cas de perte de connexion
  reconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max reconnection attempts reached');
      return;
    }

    setTimeout(() => {
      console.log(`Attempting to reconnect... (${this.reconnectAttempts + 1}/${this.maxReconnectAttempts})`);
      this.reconnectAttempts++;
      this.initializeWebSocket();
    }, 5000 * Math.pow(2, this.reconnectAttempts)); // Exponential backoff
  }

  // Generate simulated price based on previous price with volatility and trend
  async generateSimulatedPrice(symbol) {
    const latestPriceEntry = await PriceHistoryModel.getLatestPriceBySymbol(symbol);
    if (!latestPriceEntry) {
      // If no history exists, get a starting price from the API or use a default
      try {
        return await this.getPriceFromAPI(symbol);
      } catch (error) {
        console.error(`Failed to get initial price for ${symbol}:`, error);
        return 100 + Math.random() * 900; // Random price between 100-1000 as fallback
      }
    }

    const currentPrice = parseFloat(latestPriceEntry.price);

    // Get or initialize trend for this symbol (1 for up, -1 for down, 0 for neutral)
    if (!this.priceTrends.has(symbol)) {
      // Initialize with a random trend
      this.priceTrends.set(symbol, Math.random() > 0.5 ? 1 : -1);
    }

    let trend = this.priceTrends.get(symbol);

    // Occasionally change trend (10% chance)
    if (Math.random() < 0.1) {
      trend = Math.random() > 0.5 ? 1 : -1;
      this.priceTrends.set(symbol, trend);
    }

    // Calculate price change with volatility and trend
    const volatilityChange = (Math.random() - 0.5) * 2 * VOLATILITY_FACTOR; // Random between -VOLATILITY_FACTOR and +VOLATILITY_FACTOR
    const trendChange = trend * TREND_STRENGTH;
    const priceChange = volatilityChange + trendChange;

    // Apply change to current price
    let newPrice = currentPrice * (1 + priceChange);

    // Ensure price doesn't go below 1
    newPrice = Math.max(1, newPrice);

    // Round to 2 decimal places
    newPrice = parseFloat(newPrice.toFixed(2));

    return newPrice;
  }

  // Get price from API (Finnhub)
  async getPriceFromAPI(symbol) {
    if (!FINNHUB_API_KEY) {
      throw new Error('FINNHUB_API_KEY is not configured.');
    }

    const response = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
    return parseFloat(response.data.c); // 'c' is the current price in Finnhub's response
  }

  // Start periodic price updates
  startPriceUpdates() {
    if (this.priceUpdateTimer) {
      clearInterval(this.priceUpdateTimer);
    }

    this.priceUpdateTimer = setInterval(async () => {
      try {
        // Get all assets from the database
        const AssetModel = require('../models/assetModel');
        const assets = await AssetModel.find();

        // Update prices for all assets
        for (const asset of assets) {
          try {
            let newPrice;

            if (USE_SIMULATED_PRICES) {
              // Generate simulated price
              newPrice = await this.generateSimulatedPrice(asset.symbol);
            } else {
              // Get real price from API
              newPrice = await this.getPriceFromAPI(asset.symbol);
            }

            // Store the new price in PriceHistory
            await PriceHistoryModel.create({
              asset_id: asset.id,
              price: newPrice,
              timestamp: new Date()
            });

            // Notify subscribers
            if (this.subscribers.has(asset.symbol)) {
              this.subscribers.get(asset.symbol).forEach(callback => {
                try {
                  callback(newPrice);
                } catch (error) {
                  console.error(`Error in price update callback for ${asset.symbol}:`, error);
                }
              });
            }
          } catch (error) {
            console.error(`Failed to update price for ${asset.symbol}:`, error);
          }
        }
      } catch (error) {
        console.error('Error during price update cycle:', error);
      }
    }, PRICE_UPDATE_INTERVAL);

    console.log(`Price updates started with interval of ${PRICE_UPDATE_INTERVAL}ms`);
  }

  // Stop periodic price updates
  stopPriceUpdates() {
    if (this.priceUpdateTimer) {
      clearInterval(this.priceUpdateTimer);
      this.priceUpdateTimer = null;
      console.log('Price updates stopped');
    }
  }

  // Nettoyer les ressources
  cleanup() {
    if (this.ws) {
      this.ws.close();
    }
    this.stopPriceUpdates();
    this.subscribers.clear();
    // this.prices.clear(); // No longer caching prices in memory
  }
}

// Créer une instance singleton
const marketDataService = new MarketDataService();

module.exports = marketDataService;
