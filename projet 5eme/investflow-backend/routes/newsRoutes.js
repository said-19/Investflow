const express = require('express');
const { listNews, getNewsById, createNews, importNews, seedDemoNews } = require('../controllers/newsController');
const { validateToken } = require('../middleware/authMiddleware');

const router = express.Router();

// Public endpoints for news listing and details
router.get('/', listNews);
router.get('/:id', getNewsById);

// Protected endpoints
router.post('/', validateToken, createNews);
router.post('/import', validateToken, importNews);
router.post('/seed', validateToken, seedDemoNews);

module.exports = router;
