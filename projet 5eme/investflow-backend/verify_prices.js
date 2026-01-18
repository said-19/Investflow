require('dotenv').config();
const assetController = require('./controllers/assetController');
const { sequelize } = require('./models/assetModel');

async function verifyAssetPrices() {
  console.log('Démarrage de la vérification des prix...');

  const mockReq = {};
  const mockRes = {
    json: (data) => {
      console.log('Résultat de getAssets:');
      console.log(JSON.stringify(data, null, 2));
    },
    status: (code) => {
      console.error('Réponse avec le statut:', code);
      return {
        json: (data) => {
          console.error('Message d`erreur:');
          console.error(JSON.stringify(data, null, 2));
        }
      };
    }
  };

  try {
    await assetController.getAssets(mockReq, mockRes);
  } catch (error) {
    console.error('Une erreur est survenue lors de l`appel de getAssets:', error);
  } finally {
    // Fermer la connexion à la base de données pour que le script se termine
    await sequelize.close();
    console.log('Connexion à la base de données fermée.');
  }
}

verifyAssetPrices();
