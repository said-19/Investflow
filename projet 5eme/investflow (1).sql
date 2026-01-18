-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : mer. 29 oct. 2025 à 13:16
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `investflow`
--

-- --------------------------------------------------------

--
-- Structure de la table `assets`
--

CREATE TABLE `assets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `symbol` varchar(16) NOT NULL,
  `name` varchar(255) NOT NULL,
  `current_price` decimal(18,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `assets`
--

INSERT INTO `assets` (`id`, `symbol`, `name`, `current_price`, `created_at`, `updated_at`) VALUES
(1, 'APL', 'AlphaTech Ltd', 152.35, '2025-09-23 12:40:40', '2025-09-23 12:40:40'),
(2, 'CRP', 'CryptoPrime', 30215.12, '2025-09-23 12:40:40', '2025-09-23 12:40:40'),
(3, 'OBL', 'ObliCorp Bond', 101.75, '2025-09-23 12:40:40', '2025-09-23 12:40:40'),
(4, 'ENE', 'Energia SA', 68.44, '2025-09-23 12:40:40', '2025-09-23 12:40:40'),
(5, 'FIN', 'FinServe Inc', 44.21, '2025-09-23 12:40:40', '2025-09-23 12:40:40'),
(6, 'IDX', 'Index 500 ETF', 413.57, '2025-09-23 12:40:40', '2025-09-23 12:40:40');

-- --------------------------------------------------------

--
-- Structure de la table `chat_messages`
--

CREATE TABLE `chat_messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `message` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `news`
--

CREATE TABLE `news` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `excerpt` text DEFAULT NULL,
  `content` text NOT NULL,
  `source` varchar(100) DEFAULT NULL,
  `author` varchar(100) DEFAULT NULL,
  `url` varchar(512) NOT NULL,
  `image_url` varchar(512) DEFAULT NULL,
  `category` varchar(50) DEFAULT 'finance',
  `published_at` datetime NOT NULL DEFAULT current_timestamp(),
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `news`
--

INSERT INTO `news` (`id`, `title`, `excerpt`, `content`, `source`, `author`, `url`, `image_url`, `category`, `published_at`, `created_at`, `updated_at`) VALUES
(1, 'Les marchés européens en hausse après les annonces de la BCE', 'Les indices boursiers européens ont progressé suite aux décisions de politique monétaire de la Banque Centrale Européenne.', 'Les marchés européens ont clôturé en hausse ce mercredi, portés par les annonces de la BCE concernant le maintien des taux directeurs. Les investisseurs ont salué la prudence de l\'institution monétaire face aux incertitudes économiques mondiales. Le CAC 40 a gagné 1,2%, tandis que le DAX allemand progressait de 0,8%.', 'InvestFlow News', 'Équipe InvestFlow', '#demo-1', 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800', 'finance', '2025-10-21 00:33:20', '2025-10-21 00:33:20', '2025-10-21 00:33:20'),
(2, 'Le secteur technologique sous pression après les résultats trimestriels', 'Les valeurs technologiques reculent après la publication de résultats décevants de plusieurs géants du secteur.', 'Le secteur technologique a connu une séance difficile avec des baisses généralisées suite à la publication de résultats trimestriels en deçà des attentes. Les investisseurs s\'inquiètent du ralentissement de la croissance et de l\'impact de la hausse des taux d\'intérêt sur les valorisations. Les analystes recommandent la prudence à court terme.', 'InvestFlow News', 'Équipe InvestFlow', '#demo-2', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'finance', '2025-10-20 00:33:20', '2025-10-21 00:33:20', '2025-10-21 00:33:20'),
(3, 'L\'or atteint un nouveau sommet historique', 'Le prix de l\'or franchit la barre des 2100 dollars l\'once, porté par les tensions géopolitiques.', 'L\'or a atteint un nouveau record historique ce matin, franchissant les 2100 dollars l\'once pour la première fois. Cette hausse s\'explique par la recherche de valeurs refuges dans un contexte d\'incertitudes géopolitiques croissantes. Les analystes prévoient une poursuite de cette tendance haussière dans les prochains mois.', 'InvestFlow News', 'Équipe InvestFlow', '#demo-3', 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=800', 'finance', '2025-10-19 00:33:20', '2025-10-21 00:33:20', '2025-10-21 00:33:20'),
(4, 'Les cryptomonnaies rebondissent après une semaine difficile', 'Bitcoin et Ethereum enregistrent des gains significatifs après plusieurs jours de baisse.', 'Le marché des cryptomonnaies affiche un rebond notable avec le Bitcoin qui regagne 5% et l\'Ethereum qui progresse de 7%. Ce retournement intervient après une semaine marquée par des prises de bénéfices massives. Les volumes d\'échanges restent élevés, témoignant d\'un regain d\'intérêt des investisseurs institutionnels.', 'InvestFlow News', 'Équipe InvestFlow', '#demo-4', 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800', 'finance', '2025-10-18 00:33:20', '2025-10-21 00:33:20', '2025-10-21 00:33:20'),
(5, 'Les obligations d\'État attirent à nouveau les investisseurs', 'Le marché obligataire connaît un regain d\'intérêt avec la stabilisation des taux.', 'Les obligations d\'État retrouvent leur attrait auprès des investisseurs après plusieurs mois de délaissement. La stabilisation des taux d\'intérêt et les perspectives de ralentissement économique incitent les gestionnaires de fonds à se repositionner sur ces actifs considérés comme plus sûrs. Les rendements des obligations à 10 ans se maintiennent autour de 4%.', 'InvestFlow News', 'Équipe InvestFlow', '#demo-5', 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800', 'finance', '2025-10-17 00:33:20', '2025-10-21 00:33:20', '2025-10-21 00:33:20');

-- --------------------------------------------------------

--
-- Structure de la table `orders`
--

CREATE TABLE `orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `symbol` varchar(16) NOT NULL,
  `side` enum('BUY','SELL') NOT NULL,
  `quantity` decimal(18,8) NOT NULL,
  `order_type` enum('MARKET','LIMIT') NOT NULL DEFAULT 'MARKET',
  `price` decimal(18,2) NOT NULL,
  `status` enum('filled','pending','rejected') NOT NULL DEFAULT 'filled',
  `total` decimal(18,2) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ;

--
-- Déchargement des données de la table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `asset_id`, `symbol`, `side`, `quantity`, `order_type`, `price`, `status`, `total`, `created_at`, `updated_at`) VALUES
(1, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-24 01:27:03', '2025-10-24 01:27:03'),
(2, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-24 01:52:17', '2025-10-24 01:52:17'),
(3, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-24 01:56:03', '2025-10-24 01:56:03'),
(8, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-24 02:11:46', '2025-10-24 02:11:46'),
(9, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-24 02:20:19', '2025-10-24 02:20:19'),
(14, 9, 4, 'ENE', 'BUY', 10.00000000, 'MARKET', 68.44, 'filled', 684.40, '2025-10-29 11:21:23', '2025-10-29 11:21:23'),
(17, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-29 11:40:15', '2025-10-29 11:40:15'),
(19, 9, 1, 'APL', 'BUY', 10.00000000, 'MARKET', 152.35, 'filled', 1523.50, '2025-10-29 12:15:36', '2025-10-29 12:15:36');

-- --------------------------------------------------------

--
-- Structure de la table `signal_follows`
--

CREATE TABLE `signal_follows` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `signal_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `simulations`
--

CREATE TABLE `simulations` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `type` enum('REAL_TIME','BACKTEST','GAMIFIED','LONG_TERM') NOT NULL,
  `difficulty` enum('Débutant','Intermédiaire','Avancé') NOT NULL,
  `tag` varchar(255) DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `simulations`
--

INSERT INTO `simulations` (`id`, `title`, `description`, `type`, `difficulty`, `tag`, `createdAt`, `updatedAt`) VALUES
(1, 'Simulation en temps réel', 'Tradez sur des données marché en direct sans risque, avec un capital virtuel.', 'REAL_TIME', 'Intermédiaire', 'Temps réel', '2025-10-21 01:07:10', '2025-10-21 01:07:10'),
(2, 'Jeu de trading – Défi quotidien', 'Relevez des défis quotidiens avec des objectifs précis et un classement.', 'GAMIFIED', 'Débutant', 'Gamifié', '2025-10-21 01:07:10', '2025-10-21 01:07:10'),
(3, 'Backtest – Stratégie moyenne mobile', 'Testez une stratégie simple sur l’historique pour évaluer ses performances.', 'BACKTEST', 'Intermédiaire', 'Backtest', '2025-10-21 01:07:10', '2025-10-21 01:07:10'),
(4, 'Portefeuille passif – DCA', 'Simulez un plan d’investissement programmé (DCA) sur plusieurs actifs.', 'LONG_TERM', 'Débutant', 'Long terme', '2025-10-21 01:07:10', '2025-10-21 01:07:10');

-- --------------------------------------------------------

--
-- Structure de la table `trading_signals`
--

CREATE TABLE `trading_signals` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `type` enum('ACHAT','VENTE') NOT NULL,
  `price` decimal(18,2) NOT NULL,
  `confidence` tinyint(3) UNSIGNED NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `balance` decimal(10,2) NOT NULL DEFAULT 10000.00,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `balance`, `created_at`, `updated_at`) VALUES
(9, 'skander nacheb', 'skandernacheb@gmail.com', '$2b$10$SyNoipXEIwEcBoueyLkKPOxLC2Dms2fBl5wPQ8BlNHuMj88UBJ/mO', 10000.00, '2025-10-23 10:02:25', '2025-10-23 10:02:25');

-- --------------------------------------------------------

--
-- Structure de la table `user_portfolio`
--

CREATE TABLE `user_portfolio` (
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `asset_id` bigint(20) UNSIGNED NOT NULL,
  `quantity` decimal(18,8) NOT NULL DEFAULT 0.00000000,
  `average_price` decimal(18,2) NOT NULL DEFAULT 0.00,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `assets`
--
ALTER TABLE `assets`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_assets_symbol` (`symbol`);

--
-- Index pour la table `chat_messages`
--
ALTER TABLE `chat_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `chat_messages_user_id_foreign` (`user_id`);

--
-- Index pour la table `news`
--
ALTER TABLE `news`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_category` (`category`),
  ADD KEY `idx_published_at` (`published_at`);

--
-- Index pour la table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_orders_user_id` (`user_id`),
  ADD KEY `idx_orders_asset_id` (`asset_id`),
  ADD KEY `idx_orders_created_at` (`created_at`);

--
-- Index pour la table `signal_follows`
--
ALTER TABLE `signal_follows`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `signal_follows_user_signal_unique` (`user_id`,`signal_id`),
  ADD KEY `signal_follows_signal_id_foreign` (`signal_id`);

--
-- Index pour la table `simulations`
--
ALTER TABLE `simulations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `trading_signals`
--
ALTER TABLE `trading_signals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `trading_signals_user_id_foreign` (`user_id`),
  ADD KEY `trading_signals_asset_id_foreign` (`asset_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_users_email` (`email`);

--
-- Index pour la table `user_portfolio`
--
ALTER TABLE `user_portfolio`
  ADD PRIMARY KEY (`user_id`,`asset_id`),
  ADD KEY `idx_up_asset` (`asset_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `assets`
--
ALTER TABLE `assets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `chat_messages`
--
ALTER TABLE `chat_messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `news`
--
ALTER TABLE `news`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `signal_follows`
--
ALTER TABLE `signal_follows`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `simulations`
--
ALTER TABLE `simulations`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `trading_signals`
--
ALTER TABLE `trading_signals`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `chat_messages`
--
ALTER TABLE `chat_messages`
  ADD CONSTRAINT `chat_messages_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_asset` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `signal_follows`
--
ALTER TABLE `signal_follows`
  ADD CONSTRAINT `signal_follows_signal_id_foreign` FOREIGN KEY (`signal_id`) REFERENCES `trading_signals` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `signal_follows_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `trading_signals`
--
ALTER TABLE `trading_signals`
  ADD CONSTRAINT `trading_signals_asset_id_foreign` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `trading_signals_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `user_portfolio`
--
ALTER TABLE `user_portfolio`
  ADD CONSTRAINT `fk_up_asset` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`),
  ADD CONSTRAINT `fk_up_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
