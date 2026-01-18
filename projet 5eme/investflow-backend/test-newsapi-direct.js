// Test direct de l'API News API
require('dotenv').config();
const axios = require('axios');

async function testNewsAPI() {
  const apiKey = process.env.NEWS_API_KEY;
  
  console.log('🔑 Clé API:', apiKey ? apiKey.substring(0, 8) + '...' : 'Non configurée');
  console.log('');

  // Test 1: Articles business en français
  console.log('📰 Test 1: Articles business en français...');
  try {
    const response1 = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: {
        category: 'business',
        language: 'fr',
        pageSize: 5,
        apiKey: apiKey,
      },
      timeout: 10000,
    });
    
    console.log(`✅ Statut: ${response1.data.status}`);
    console.log(`📊 Total: ${response1.data.totalResults} articles`);
    console.log(`📋 Reçus: ${response1.data.articles?.length || 0} articles`);
    
    if (response1.data.articles && response1.data.articles.length > 0) {
      console.log('\n📄 Premiers articles:');
      response1.data.articles.slice(0, 3).forEach((article, i) => {
        console.log(`\n${i + 1}. ${article.title}`);
        console.log(`   Source: ${article.source?.name}`);
        console.log(`   URL: ${article.url}`);
      });
    }
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }

  console.log('\n' + '='.repeat(60) + '\n');

  // Test 2: Articles business sans filtre de langue
  console.log('📰 Test 2: Articles business (toutes langues)...');
  try {
    const response2 = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: {
        category: 'business',
        pageSize: 5,
        apiKey: apiKey,
      },
      timeout: 10000,
    });
    
    console.log(`✅ Statut: ${response2.data.status}`);
    console.log(`📊 Total: ${response2.data.totalResults} articles`);
    console.log(`📋 Reçus: ${response2.data.articles?.length || 0} articles`);
    
    if (response2.data.articles && response2.data.articles.length > 0) {
      console.log('\n📄 Premiers articles:');
      response2.data.articles.slice(0, 3).forEach((article, i) => {
        console.log(`\n${i + 1}. ${article.title}`);
        console.log(`   Source: ${article.source?.name}`);
      });
    }
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }

  console.log('\n' + '='.repeat(60) + '\n');

  // Test 3: Recherche par mot-clé
  console.log('📰 Test 3: Recherche "finance" ou "bourse"...');
  try {
    const response3 = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: 'finance OR bourse OR trading',
        language: 'fr',
        sortBy: 'publishedAt',
        pageSize: 5,
        apiKey: apiKey,
      },
      timeout: 10000,
    });
    
    console.log(`✅ Statut: ${response3.data.status}`);
    console.log(`📊 Total: ${response3.data.totalResults} articles`);
    console.log(`📋 Reçus: ${response3.data.articles?.length || 0} articles`);
    
    if (response3.data.articles && response3.data.articles.length > 0) {
      console.log('\n📄 Premiers articles:');
      response3.data.articles.slice(0, 3).forEach((article, i) => {
        console.log(`\n${i + 1}. ${article.title}`);
        console.log(`   Source: ${article.source?.name}`);
        console.log(`   Date: ${new Date(article.publishedAt).toLocaleDateString('fr-FR')}`);
      });
    }
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testNewsAPI();
