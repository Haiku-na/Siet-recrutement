-- Table structure for table `entreprise`
CREATE TABLE IF NOT EXISTS `entreprise` (
  `id_entreprise` int NOT NULL,
  `nom_entreprise` varchar(100) NOT NULL,
  `descrip_entreprise` varchar(1000) NOT NULL,
  `secteur_entreprise` varchar(1000) NOT NULL,
  `url_site_entreprise` varchar(1000) NOT NULL,
  `logo_url_entreprise` varchar(1000) NOT NULL,
  PRIMARY KEY (`id_entreprise`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


-- Table structure for table `user`
CREATE TABLE IF NOT EXISTS `user` (
  `id_user` int NOT NULL,
  `nom_user` varchar(100) NOT NULL,
  `prenom_user` varchar(100) NOT NULL,
  `mail_user` varchar(100) NOT NULL,
  `tel_user` int NOT NULL,
  `adresse_user` varchar(100) NOT NULL,
  `cp_user` int NOT NULL,
  `pays_user` varchar(100) NOT NULL,
  `employeur_user` tinyint DEFAULT NULL,
  `mdp_user` varchar(100) NOT NULL,
  `cv` varchar(200) DEFAULT NULL,
  `id_entreprise` int DEFAULT NULL,
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `mail_user_UNIQUE` (`mail_user`),
  KEY `id_entreprise_idx` (`id_entreprise`),
  CONSTRAINT `fk_user_entreprise` FOREIGN KEY (`id_entreprise`) REFERENCES `entreprise` (`id_entreprise`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


-- Table structure for table `annonce`
CREATE TABLE IF NOT EXISTS `annonce` (
  `id_annonce` int NOT NULL,
  `id_entreprise` int NOT NULL,
  `cp_annonce` varchar(100) NOT NULL,
  `ville_annonce` varchar(100) NOT NULL,
  `type_contrat` varchar(100) NOT NULL,
  `salaire` varchar(200) NOT NULL,
  `avantage` varchar(1000) NOT NULL,
  `titre_poste` varchar(100) NOT NULL,
  `descrip_annonce` varchar(1000) NOT NULL,
  PRIMARY KEY (`id_annonce`),
  KEY `id_entreprise_idx` (`id_entreprise`),
  CONSTRAINT `fk_annonce_entreprise` FOREIGN KEY (`id_entreprise`) REFERENCES `entreprise` (`id_entreprise`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Table structure for table `candidature`

CREATE TABLE IF NOT EXISTS `candidature` (
  `id_candidature` int NOT NULL,
  `id_annonce` int NOT NULL,
  `id_user` int NOT NULL,
  `date` datetime NOT NULL,
  `message` varchar(1000) DEFAULT NULL,
  `nom_user` varchar(100) NOT NULL,
  `prenom_user` varchar(100) NOT NULL,
  `tel_user` int NOT NULL,
  `email_user` varchar(100) NOT NULL,
  PRIMARY KEY (`id_candidature`),
  KEY `id_annonce_idx` (`id_annonce`),
  KEY `id_user_idx` (`id_user`),
  CONSTRAINT `fk_candidature_annonce` FOREIGN KEY (`id_annonce`) REFERENCES `annonce` (`id_annonce`),
  CONSTRAINT `fk_candidature_user` FOREIGN KEY (`id_user`) REFERENCES `user` (`id_user`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
