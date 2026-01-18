/* eslint-disable no-console */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const Asset = require('../models/assetModel');
const User = require('../models/userModel');
const Order = require('../models/orderModel');

let mongodInstance = null;

async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (uri) {
    try {
      await mongoose.connect(uri);
      console.log('Connected to MongoDB at', uri);
      return;
    } catch (err) {
      console.warn('Failed to connect to MONGO_URI, falling back to in-memory:', err.message);
    }
  }
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongodInstance = await MongoMemoryServer.create();
    const memUri = mongodInstance.getUri();
    await mongoose.connect(memUri);
    console.log('Connected to in-memory MongoDB');
  } catch (err) {
    console.error('Failed to start in-memory MongoDB:', err);
    process.exit(1);
  }
}

async function disconnectDB() {
  try { await mongoose.connection.close(); } catch (e) {}
  if (mongodInstance) {
    try { await mongodInstance.stop(); } catch (e) {}
  }
}

function buildSampleAssets() {
  return [
    { symbol: 'APL', name: 'AlphaTech Ltd', currentPrice: 152.35 },
    { symbol: 'CRP', name: 'CryptoPrime', currentPrice: 30215.12 },
    { symbol: 'OBL', name: 'ObliCorp Bond', currentPrice: 101.75 },
    { symbol: 'ENE', name: 'Energia SA', currentPrice: 68.44 },
    { symbol: 'FIN', name: 'FinServe Inc', currentPrice: 44.21 },
    { symbol: 'IDX', name: 'Index 500 ETF', currentPrice: 413.57 },
  ];
}

async function upsertAssets(assets) {
  let upserted = 0;
  for (const a of assets) {
    await Asset.updateOne(
      { symbol: a.symbol },
      { $set: { name: a.name, currentPrice: a.currentPrice } },
      { upsert: true }
    );
    upserted += 1;
  }
  return upserted;
}

async function ensureDemoUser() {
  const email = 'demo@investflow.com';
  const existing = await User.findOne({ email });
  if (existing) return existing;

  const password = await bcrypt.hash('password123', 10);
  const user = new User({ username: 'Demo', email, password, portfolio: [] });
  await user.save();
  return user;
}

async function assignPortfolio(user) {
  const assets = await Asset.find({ symbol: { $in: ['APL', 'CRP', 'OBL'] } }).select('_id');
  
  const assetIds = assets.map(a => a._id);
  user.portfolio = assetIds;
  await user.save();
}

async function createSampleOrders(user) {
  // Eviter les doublons: si l'utilisateur a déjà des ordres, ne rien faire
  const existing = await Order.findOne({ user: user._id });
  if (existing) return 0;

  const pick = async (symbol, side, qty) => {
    const a = await Asset.findOne({ symbol });
    if (!a) return null;
    const price = a.currentPrice;
    const total = Number((price * qty).toFixed(2));
    return {
      user: user._id,
      symbol,
      side,
      quantity: qty,
      orderType: 'MARKET',
      price,
      status: 'filled',
      total
    };
  };

  const o1 = await pick('APL', 'BUY', 10);
  const o2 = await pick('CRP', 'SELL', 0.5);
  const docs = [o1, o2].filter(Boolean);
  if (!docs.length) return 0;

  const res = await Order.insertMany(docs);
  return res.length;
}

async function main() {
  await connectDB();

  try {
    const assets = buildSampleAssets();
    const count = await upsertAssets(assets);
    console.log(`Upserted ${count} assets.`);

    const user = await ensureDemoUser();
    await assignPortfolio(user);
    console.log('Demo user ready:', user.email);

    const ordersCreated = await createSampleOrders(user);
    console.log(`Sample orders created: ${ordersCreated}`);

    const totalAssets = await Asset.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    console.log(`Totals => Assets: ${totalAssets}, Users: ${totalUsers}, Orders: ${totalOrders}`);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

main();
