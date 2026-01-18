const Asset = require('../models/assetModel');

const getAssets = async (req, res) => {
  try {
    const assets = await Asset.find();
    res.json(assets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const addAsset = async (req, res) => {
  const { symbol, name, currentPrice } = req.body;
  try {
    const newAsset = await Asset.create({ symbol, name, currentPrice });
    res.status(201).json(newAsset);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { getAssets, addAsset };
