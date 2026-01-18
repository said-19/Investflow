require('dotenv').config();
const axios = require('axios');
const { News } = require('../models/index');
const sequelize = require('../config/database');

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

async function importFinancialNews() {
  try {
    // Connexion à la base de données
    await sequelize.authenticate();
    console.log('Connexion à la base de données établie.');

    // Configuration de la requête NewsAPI
    const response = await axios.get(NEWS_API_URL, {
      params: {
        q: '(finance OR trading OR stocks OR market) AND (NYSE OR NASDAQ)',
        language: 'en',
        sortBy: 'publishedAt',
        pageSize: 100,
        apiKey: NEWS_API_KEY
      }
    });

    if (response.data.articles && response.data.articles.length > 0) {
      // Préparation des données pour l'insertion
      const newsToInsert = response.data.articles.map(article => ({
        title: article.title,
        excerpt: article.description,
        content: article.content,
        source: article.source.name,
        author: article.author,
        url: article.url,
        image_url: article.urlToImage,
        published_at: article.publishedAt,
        category: 'finance'
      }));

      // Insertion des actualités dans la base de données
      await News.bulkCreate(newsToInsert, {
        updateOnDuplicate: ['title', 'excerpt', 'content', 'source', 'author', 'image_url', 'updated_at']
      });

      console.log(`${newsToInsert.length} actualités importées avec succès!`);
    } else {
      console.log('Aucune actualité trouvée.');
    }

  } catch (error) {
    console.error('Erreur lors de l\'importation des actualités:', error.message);
    if (error.response) {
      console.error('Réponse de l\'API:', error.response.data);
    }
  } finally {
    // Fermeture de la connexion
    await sequelize.close();
  }
}

// Exécution du script
importFinancialNews();