-- Migration de la table news pour ajouter les nouvelles colonnes
USE investflow;

-- Vérifier si la table existe et la recréer avec la nouvelle structure
DROP TABLE IF EXISTS `news`;

CREATE TABLE `news` (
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

SELECT 'Table news migrée avec succès!' AS Message;
