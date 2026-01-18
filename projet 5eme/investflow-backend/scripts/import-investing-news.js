const axios = require('axios');
const { News } = require('../models');
const { sequelize } = require('../config/database');

// Configuration de l'API News
const NEWS_API_KEY = 'db85d6142bdb4cc89edbb8596113edad'; // Votre clé API News
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

async function importNews() {
  try {
    console.log('Début de l\'importation des actualités...');

    // Paramètres de la requête
    const params = {
      category: 'business',
      language: 'en',
      pageSize: 100, // Maximum d'articles par requête
      apiKey: NEWS_API_KEY
    };

    // Faire la requête à l'API News
    const response = await axios.get(NEWS_API_URL, { params });
    const articles = response.data.articles;

    console.log(`${articles.length} articles trouvés`);

    // Pour chaque article
    for (const article of articles) {
      try {
        // Créer ou mettre à jour l'article dans la base de données
        await News.create({
          title: article.title,
          excerpt: article.description,
          content: article.content || article.description,
          author: article.author,
          source: article.source.name,
          url: article.url,
          image_url: article.urlToImage,
          category: 'finance',
          published_at: article.publishedAt
        });
      } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
          console.log(`Article déjà existant: ${article.title}`);
          continue;
        }
        console.error(`Erreur lors de l'importation de l'article: ${article.title}`, error);
      }
    }

    console.log('Importation terminée avec succès');
  } catch (error) {
    console.error('Erreur lors de l\'importation des actualités:', error);
    throw error;
  } finally {
    // Fermer la connexion à la base de données
    await sequelize.close();
  }
}

// Exécuter l'importation
importNews()
  .then(() => {
    console.log('Script terminé');
    process.exit(0);
  })
  .catch(error => {
    console.error('Erreur fatale:', error);
    process.exit(1);
  });