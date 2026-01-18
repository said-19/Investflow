-- Créer la base de données investflow si elle n'existe pas
CREATE DATABASE IF NOT EXISTS investflow;

-- Utiliser la base de données investflow
USE investflow;

-- Créer l'utilisateur investflow_user avec le mot de passe si il n'existe pas déjà
CREATE USER IF NOT EXISTS 'investflow_user'@'localhost' IDENTIFIED BY 'strong_password';

-- Donner tous les privilèges à l'utilisateur sur la base de données investflow
GRANT ALL PRIVILEGES ON investflow.* TO 'investflow_user'@'localhost';

-- Appliquer les changements
FLUSH PRIVILEGES;

-- Table: news
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` BIGINT(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `excerpt` TEXT NULL,
  `content` TEXT NOT NULL, 
  `source_name` VARCHAR(100) NULL,
  `author` VARCHAR(100) NULL,
  `url` VARCHAR(512) NOT NULL,
  `image_url` VARCHAR(512) NULL,
  `category` VARCHAR(50) DEFAULT 'finance',
  `published_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `idx_url` (`url`),
  INDEX `idx_category` (`category`),
  INDEX `idx_published_at` (`published_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Afficher un message de confirmation
SELECT 'Base de données investflow et table news créées avec succès!' AS Message;