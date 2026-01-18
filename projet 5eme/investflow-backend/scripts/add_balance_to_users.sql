
USE investflow;

-- Ajouter la colonne balance à la table users si elle n'existe pas déjà
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS balance DECIMAL(10, 2) NOT NULL DEFAULT 10000.00 AFTER password;

-- Mettre à jour les utilisateurs existants avec le solde par défaut
UPDATE users SET balance = 10000.00 WHERE balance IS NULL;

SELECT 'Colonne balance ajoutée à la table users avec succès!' AS Message;
