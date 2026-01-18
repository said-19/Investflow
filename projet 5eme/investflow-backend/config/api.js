require('dotenv').config();

module.exports = {
    NEWS_API_KEY: process.env.NEWS_API_KEY,
    NEWS_API_URL: 'https://newsapi.org/v2',
    NEWS_CATEGORIES: ['business', 'technology', 'general'],
    NEWS_LANGUAGES: ['fr', 'en'],
    NEWS_PAGE_SIZE: 20
};