# Configuration du système d'actualités InvestFlow

## 📋 Vue d'ensemble

Le système d'actualités permet d'afficher des articles financiers provenant de **News API** ou d'utiliser des données de démonstration si l'API n'est pas configurée.

## 🗄️ Base de données

### 1. Créer la table `news`

La table est automatiquement créée par Sequelize au démarrage du serveur. Si vous souhaitez la créer manuellement :

```sql
CREATE TABLE IF NOT EXISTS `news` (
  `id` BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `excerpt` TEXT NULL,
  `content` TEXT NOT NULL,
  `source` VARCHAR(100) NULL,
  `author` VARCHAR(100) NULL,
  `url` VARCHAR(512) NOT NULL,
  `image_url` VARCHAR(512) NULL,
  `category` VARCHAR(50) DEFAULT 'finance',
  `published_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_category` (`category`),
  INDEX `idx_published_at` (`published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## 🔑 Configuration News API (Optionnel)

### 1. Obtenir une clé API gratuite

1. Visitez [https://newsapi.org/](https://newsapi.org/)
2. Créez un compte gratuit
3. Copiez votre clé API

### 2. Configurer la clé dans le backend

Dans `investflow-backend/.env` :

```env
NEWS_API_KEY=votre_cle_api_ici
```

**Note:** Si vous ne configurez pas `NEWS_API_KEY`, le système utilisera automatiquement des articles de démonstration.

## 🚀 Démarrage

### 1. Backend

```bash
cd investflow-backend
npm install
npm start
```

Le serveur va :
- Se connecter à MySQL
- Créer/synchroniser la table `news`
- Charger automatiquement des articles (depuis News API ou données de démo)

### 2. Frontend

```bash
cd investflow-frontend
npm install
npm start
```

Accédez à [http://localhost:3000/news](http://localhost:3000/news)

## 📡 Endpoints API

### Publics (sans authentification)

- **GET** `/api/news` - Liste des actualités
  - Query params: `?limit=10` (par défaut: 10)
  
- **GET** `/api/news/:id` - Détail d'un article

### Protégés (nécessitent un token JWT)

- **POST** `/api/news` - Créer un article manuellement
  ```json
  {
    "title": "Titre de l'article",
    "excerpt": "Résumé court",
    "content": "Contenu complet",
    "source": "Source",
    "author": "Auteur",
    "url": "https://...",
    "image_url": "https://...",
    "category": "finance"
  }
  ```

- **POST** `/api/news/import` - Importer depuis News API
  - Importe les 20 derniers articles business
  - Évite les doublons (vérifie par URL)

- **POST** `/api/news/seed` - Créer des articles de démonstration
  - Crée 5 articles de test

## 🔄 Import automatique

Le système importe automatiquement des articles au démarrage si la table est vide.

### Import manuel via API

Avec un token JWT valide :

```bash
curl -X POST http://localhost:5000/api/news/import \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

### Import programmé (optionnel)

Pour importer automatiquement toutes les heures, ajoutez dans `server.js` :

```javascript
// Importer les actualités toutes les heures
setInterval(async () => {
  console.log('Importing news...');
  await newsService.importNewsFromAPI();
}, 3600000); // 1 heure
```

## 🎨 Personnalisation

### Modifier les sources d'actualités

Dans `services/newsService.js`, fonction `fetchFromNewsAPI` :

```javascript
const response = await axios.get(NEWS_API_URL, {
  params: {
    category: 'business',  // Changez la catégorie
    language: 'fr',        // Changez la langue
    pageSize: 20,          // Nombre d'articles
    apiKey: NEWS_API_KEY,
  }
});
```

Catégories disponibles : `business`, `technology`, `science`, `health`, `sports`, `entertainment`

### Ajouter des filtres sur le frontend

Dans `pages/News.js`, ajoutez des filtres par catégorie, source, etc.

## 🧹 Maintenance

### Nettoyer les anciens articles

```javascript
// Dans le backend, appeler :
await newsService.cleanOldNews(30); // Supprime les articles > 30 jours
```

### Vérifier le nombre d'articles

```sql
SELECT COUNT(*) FROM news;
SELECT source, COUNT(*) FROM news GROUP BY source;
```

## 🐛 Dépannage

### Erreur "Erreur lors de la récupération des articles"

1. Vérifiez que le backend est démarré : `http://localhost:5000/api/news`
2. Vérifiez la connexion MySQL
3. Vérifiez les logs du serveur backend

### Aucun article ne s'affiche

1. Vérifiez la table : `SELECT * FROM news LIMIT 5;`
2. Si vide, importez manuellement :
   ```bash
   curl -X POST http://localhost:5000/api/news/seed \
     -H "Authorization: Bearer VOTRE_TOKEN"
   ```

### News API ne fonctionne pas

- Vérifiez votre clé API sur [newsapi.org/account](https://newsapi.org/account)
- Le plan gratuit a des limites : 100 requêtes/jour
- Sans clé API, le système utilise automatiquement les données de démo

## 📊 Limites News API (Plan gratuit)

- ✅ 100 requêtes par jour
- ✅ Articles des 30 derniers jours
- ✅ Actualités en français disponibles
- ❌ Pas d'accès aux archives complètes
- ❌ Pas de recherche avancée

Pour plus de fonctionnalités, consultez les [plans payants](https://newsapi.org/pricing).

## 🔐 Sécurité

- Les endpoints d'import sont protégés par JWT
- Les URLs externes sont validées
- Les images sont chargées depuis des sources externes (CORS)
- Pensez à ajouter un système de rôles (admin) pour les imports

## 📝 Prochaines étapes

1. ✅ Système de base fonctionnel
2. 🔄 Ajouter un système de catégories/tags
3. 🔄 Implémenter la recherche d'articles
4. 🔄 Ajouter des commentaires utilisateurs
5. 🔄 Système de favoris/bookmarks
6. 🔄 Notifications pour nouveaux articles
7. 🔄 RSS feed pour les actualités

## 📚 Ressources

- [News API Documentation](https://newsapi.org/docs)
- [Sequelize Documentation](https://sequelize.org/)
- [React Router Documentation](https://reactrouter.com/)
