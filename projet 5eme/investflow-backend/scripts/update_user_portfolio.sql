
USE investflow;

-- Ajouter les colonnes quantity et average_price à la table user_portfolio si elles n'existent pas déjà
ALTER TABLE user_portfolio 
ADD COLUMN IF NOT EXISTS quantity DECIMAL(18, 8) NOT NULL DEFAULT 0 AFTER asset_id,
ADD COLUMN IF NOT EXISTS average_price DECIMAL(18, 2) NOT NULL DEFAULT 0 AFTER quantity;

-- Mettre à jour la clé primaire pour qu'elle soit composite (user_id, asset_id)
ALTER TABLE user_portfolio DROP PRIMARY KEY;
ALTER TABLE user_portfolio ADD PRIMARY KEY (user_id, asset_id);

SELECT 'Table user_portfolio mise à jour avec succès!' AS Message;
