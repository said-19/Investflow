const express = require('express');
const { getAssets, addAsset } = require('../controllers/assetController');
const router = express.Router();
const { validateToken } = require('../middleware/authMiddleware');

router.get('/', validateToken, getAssets);
router.post('/', validateToken, addAsset);

module.exports = router;
