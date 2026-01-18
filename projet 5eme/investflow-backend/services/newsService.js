const axios = require('axios');
const News = require('../models/newsModel');

// Configuration News API
const NEWS_API_KEY = process.env.NEWS_API_KEY || '';
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

/**
 * Récupère les actualités depuis News API
 * @param {string} category - Catégorie (business, technology, etc.)
 * @param {number} pageSize - Nombre d'articles à récupérer
 */
async function fetchFromNewsAPI(category = 'business', pageSize = 20) {
  if (!NEWS_API_KEY) {
    console.warn('NEWS_API_KEY is not configured. Falling back to demo news data.');
    return null;
  }

  try {
    const response = await axios.get(NEWS_API_URL, {
      params: {
        category,
        language: 'fr',
        pageSize,
        apiKey: NEWS_API_KEY,
      },
      timeout: 10000,
    });

    if (response.data && response.data.articles) {
      return response.data.articles;
    }
    return null;
  } catch (error) {
    console.error('Erreur lors de la récupération depuis News API:', error.message);
    return null;
  }
}

/**
 * Transforme un article News API en format compatible avec notre base de données
 */
function transformArticle(article) {
  return {
    title: article.title || 'Sans titre',
    excerpt: article.description || '',
    content: article.content || article.description || 'Contenu non disponible',
    source: article.source?.name || 'Source inconnue',
    author: article.author || null,
    url: article.url || '#',
    image_url: article.urlToImage || null,
    category: 'finance',
    published_at: article.publishedAt ? new Date(article.publishedAt) : new Date(),
  };
}

/**
 * Importe les actualités depuis News API vers la base de données
 */
async function importNewsFromAPI() {
  try {
    const articles = await fetchFromNewsAPI('business', 20);
    
    if (!articles || articles.length === 0) {
      console.log('Aucun article récupéré depuis News API, utilisation des données de démonstration');
      return seedDemoNews();
    }

    let imported = 0;
    for (const article of articles) {
      try {
        // Vérifier si l'article existe déjà (par URL)
        const existing = await News.sequelizeModel.findOne({
          where: { url: article.url }
        });

        if (!existing) {
          const transformed = transformArticle(article);
          await News.create(transformed);
          imported++;
        }
      } catch (err) {
        console.error('Erreur lors de l\'import d\'un article:', err.message);
      }
    }

    console.log(`${imported} nouveaux articles importés depuis News API`);
    return imported;
  } catch (error) {
    console.error('Erreur lors de l\'import des actualités:', error);
    return 0;
  }
}

/**
 * Crée des articles de démonstration si News API n'est pas disponible
 */
async function seedDemoNews() {
  const demoArticles = [
    {
      title: 'Les marchés européens en hausse après les annonces de la BCE',
      excerpt: 'Les indices boursiers européens ont progressé suite aux décisions de politique monétaire de la Banque Centrale Européenne.',
      content: 'Les marchés européens ont clôturé en hausse ce mercredi, portés par les annonces de la BCE concernant le maintien des taux directeurs. Les investisseurs ont salué la prudence de l\'institution monétaire face aux incertitudes économiques mondiales. Le CAC 40 a gagné 1,2%, tandis que le DAX allemand progressait de 0,8%.',
      source: 'InvestFlow News',
      author: 'Équipe InvestFlow',
      url: '#demo-1',
      image_url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
      category: 'finance',
      published_at: new Date(),
    },
    {
      title: 'Le secteur technologique sous pression après les résultats trimestriels',
      excerpt: 'Les valeurs technologiques reculent après la publication de résultats décevants de plusieurs géants du secteur.',
      content: 'Le secteur technologique a connu une séance difficile avec des baisses généralisées suite à la publication de résultats trimestriels en deçà des attentes. Les investisseurs s\'inquiètent du ralentissement de la croissance et de l\'impact de la hausse des taux d\'intérêt sur les valorisations. Les analystes recommandent la prudence à court terme.',
      source: 'InvestFlow News',
      author: 'Équipe InvestFlow',
      url: '#demo-2',
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      category: 'finance',
      published_at: new Date(Date.now() - 86400000), // Hier
    },
    {
      title: 'L\'or atteint un nouveau sommet historique',
      excerpt: 'Le prix de l\'or franchit la barre des 2100 dollars l\'once, porté par les tensions géopolitiques.',
      content: 'L\'or a atteint un nouveau record historique ce matin, franchissant les 2100 dollars l\'once pour la première fois. Cette hausse s\'explique par la recherche de valeurs refuges dans un contexte d\'incertitudes géopolitiques croissantes. Les analystes prévoient une poursuite de cette tendance haussière dans les prochains mois.',
      source: 'InvestFlow News',
      author: 'Équipe InvestFlow',
      url: '#demo-3',
      image_url: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800',
      category: 'finance',
      published_at: new Date(Date.now() - 172800000), // Il y a 2 jours
    },
    {
      title: 'Les cryptomonnaies rebondissent après une semaine difficile',
      excerpt: 'Bitcoin et Ethereum enregistrent des gains significatifs après plusieurs jours de baisse.',
      content: 'Le marché des cryptomonnaies affiche un rebond notable avec le Bitcoin qui regagne 5% et l\'Ethereum qui progresse de 7%. Ce retournement intervient après une semaine marquée par des prises de bénéfices massives. Les volumes d\'échanges restent élevés, témoignant d\'un regain d\'intérêt des investisseurs institutionnels.',
      source: 'InvestFlow News',
      author: 'Équipe InvestFlow',
      url: '#demo-4',
      image_url: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800',
      category: 'finance',
      published_at: new Date(Date.now() - 259200000), // Il y a 3 jours
    },
    {
      title: 'Les obligations d\'État attirent à nouveau les investisseurs',
      excerpt: 'Le marché obligataire connaît un regain d\'intérêt avec la stabilisation des taux.',
      content: 'Les obligations d\'État retrouvent leur attrait auprès des investisseurs après plusieurs mois de délaissement. La stabilisation des taux d\'intérêt et les perspectives de ralentissement économique incitent les gestionnaires de fonds à se repositionner sur ces actifs considérés comme plus sûrs. Les rendements des obligations à 10 ans se maintiennent autour de 4%.',
      source: 'InvestFlow News',
      author: 'Équipe InvestFlow',
      url: '#demo-5',
      image_url: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800',
      category: 'finance',
      published_at: new Date(Date.now() - 345600000), // Il y a 4 jours
    },
  ];

  let created = 0;
  for (const article of demoArticles) {
    try {
      const existing = await News.sequelizeModel.findOne({
        where: { url: article.url }
      });

      if (!existing) {
        await News.create(article);
        created++;
      }
    } catch (err) {
      console.error('Erreur lors de la création d\'un article de démo:', err.message);
    }
  }

  console.log(`${created} articles de démonstration créés`);
  return created;
}

/**
 * Nettoie les anciennes actualités (plus de 30 jours)
 */
async function cleanOldNews(daysToKeep = 30) {
  try {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const deleted = await News.sequelizeModel.destroy({
      where: {
        published_at: {
          [require('sequelize').Op.lt]: cutoffDate
        }
      }
    });

    console.log(`${deleted} anciens articles supprimés`);
    return deleted;
  } catch (error) {
    console.error('Erreur lors du nettoyage des anciennes actualités:', error);
    return 0;
  }
}

module.exports = {
  fetchFromNewsAPI,
  importNewsFromAPI,
  seedDemoNews,
  cleanOldNews,
};
