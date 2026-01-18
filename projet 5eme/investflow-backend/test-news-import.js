// Script de test pour l'import d'actualités
require('dotenv').config();
const newsService = require('./services/newsService');
const sequelize = require('./config/database');

async function testImport() {
  try {
    console.log('🔌 Connexion à la base de données...');
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('✅ Connecté à MySQL\n');

    console.log('📰 Test de l\'import depuis News API...');
    console.log('Clé API configurée:', process.env.NEWS_API_KEY ? 'Oui ✅' : 'Non ❌');
    console.log('');

    const imported = await newsService.importNewsFromAPI();
    
    console.log('\n✅ Import terminé !');
    console.log(`📊 ${imported} nouveaux articles importés`);

    // Afficher quelques articles
    const News = require('./models/newsModel');
    const articles = await News.findLatest(5);
    
    console.log('\n📋 Derniers articles:');
    articles.forEach((article, index) => {
      console.log(`\n${index + 1}. ${article.title}`);
      console.log(`   Source: ${article.source}`);
      console.log(`   Date: ${new Date(article.published_at).toLocaleDateString('fr-FR')}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

testImport();
