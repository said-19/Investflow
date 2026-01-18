const axios = require('axios');
require('dotenv').config();

const FMP_API_KEY = process.env.FMP_API_KEY || 'rM5YTXqkIK9eZ2IWgf2tHB5kx5Kry2BR';
const FMP_NEWS_URL = 'https://financialmodelingprep.com/api/v4/general_news';

async function testFMPAPI() {
  try {
    console.log('Testing Financial Modeling Prep API connection...');
    console.log('API Key:', FMP_API_KEY);

    const response = await axios.get(FMP_NEWS_URL, {
      params: {
        apikey: FMP_API_KEY,
        page: 0,
        size: 10,
      },
      timeout: 15000,
    });

    console.log('API Response Status:', response.status);
    console.log('Articles count:', response.data.length);
    console.log('First article:', JSON.stringify(response.data[0], null, 2));

  } catch (error) {
    console.error('Error testing FMP API:', error.response ? error.response.data : error.message);
  }
}

testFMPAPI();
