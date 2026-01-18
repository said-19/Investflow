const express = require('express');
const router = express.Router();
const communityController = require('../controllers/communityController');

// Route to get community data
router.get('/data', communityController.getCommunityData);

// Route to post a new message in the community
router.post('/message', communityController.postMessage);

module.exports = router;