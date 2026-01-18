const axios = require('axios');
require('dotenv').config();

const { CURRENTS_API_KEY, CURRENTS_API_URL } = require('../config/api');

async function testCurrentsAPI() {
  console.log('Testing Currents API connection...');
  console.log('API Key:', CURRENTS_API_KEY ? 'Present' : 'Missing');
  console.log('API URL:', CURRENTS_API_URL);

  if (!CURRENTS_API_KEY) {
    console.error('CURRENTS_API_KEY not found in environment variables');
    return;
  }

  try {
    const response = await axios.get(`${CURRENTS_API_URL}/search`, {
      params: {
        apiKey: CURRENTS_API_KEY,
        category: 'business',
        language: 'fr,en',
        limit: 5,
      },
      timeout: 30000,
    });

    console.log('✅ Currents API connection successful!');
    console.log('Response status:', response.status);
    console.log('Number of articles received:', response.data.news ? response.data.news.length : 0);

    if (response.data.news && response.data.news.length > 0) {
      console.log('\n📄 Sample article:');
      const article = response.data.news[0];
      console.log('- Title:', article.title);
      console.log('- Source:', article.source?.name || article.author);
      console.log('- Published:', article.published);
      console.log('- URL:', article.url);
    }

  } catch (error) {
    console.error('❌ Error testing Currents API:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.error('Invalid API key');
    } else if (error.response?.status === 429) {
      console.error('Rate limit exceeded');
    }
  }
}

testCurrentsAPI();
