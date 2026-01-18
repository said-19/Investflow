const News = require('../models/newsModel');
const newsService = require('../services/newsService');

// GET /api/news
async function listNews(req, res) {
  try {
    const limit = Number(req.query.limit) || 10;
    const articles = await News.findLatest(limit);
    res.json(articles);
  } catch (err) {
    console.error('Error fetching news:', err);
    res.status(500).json({ message: 'Erreur lors de la récupération des actualités' });
  }
}

// GET /api/news/:id
async function getNewsById(req, res) {
  try {
    const { id } = req.params;
    const article = await News.findById(id);
    if (!article) return res.status(404).json({ message: 'Article introuvable' });
    res.json(article);
  } catch (err) {
    console.error('Error fetching article:', err);
    res.status(500).json({ message: "Erreur lors de la récupération de l'article" });
  }
}

// POST /api/news (optional admin-only, kept for completeness)
async function createNews(req, res) {
  try {
    const { title, excerpt, content, source, author, url, image_url, category, published_at } = req.body;
    if (!title || !content || !url) {
      return res.status(400).json({ message: 'title, content et url sont requis' });
    }
    const article = await News.create({ 
      title, 
      excerpt, 
      content, 
      source, 
      author, 
      url, 
      image_url, 
      category: category || 'finance',
      published_at 
    });
    res.status(201).json(article);
  } catch (err) {
    console.error('Error creating article:', err);
    res.status(500).json({ message: "Erreur lors de la création de l'article" });
  }
}

// POST /api/news/import - Importer des actualités depuis News API
async function importNews(req, res) {
  try {
    const imported = await newsService.importNewsFromAPI();
    res.json({ 
      success: true, 
      message: `${imported} articles importés avec succès`,
      imported 
    });
  } catch (err) {
    console.error('Error importing news:', err);
    res.status(500).json({ message: "Erreur lors de l'importation des actualités" });
  }
}

// POST /api/news/seed - Créer des articles de démonstration
async function seedDemoNews(req, res) {
  try {
    const created = await newsService.seedDemoNews();
    res.json({ 
      success: true, 
      message: `${created} articles de démonstration créés`,
      created 
    });
  } catch (err) {
    console.error('Error seeding demo news:', err);
    res.status(500).json({ message: "Erreur lors de la création des articles de démonstration" });
  }
}

module.exports = { listNews, getNewsById, createNews, importNews, seedDemoNews };
