const axios = require('axios');
require('dotenv').config();

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = 'https://newsapi.org/v2';

async function testNewsAPI() {
  try {
    console.log('Testing News API connection...');
    console.log('API Key:', NEWS_API_KEY);
    
    const response = await axios.get(`${NEWS_API_URL}/everything`, {
      params: {
        q: 'finance OR bourse OR économie',
        language: 'fr',
        sortBy: 'publishedAt',
        pageSize: 20,
        apiKey: NEWS_API_KEY
      }
    });

    console.log('API Response Status:', response.data.status);
    console.log('Articles count:', response.data.articles.length);
    console.log('First article:', response.data.articles[0]);
    
  } catch (error) {
    console.error('Error testing News API:', error.response ? error.response.data : error.message);
  }
}

testNewsAPI();