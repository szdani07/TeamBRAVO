CREATE DATABASE IF NOT EXISTS `minigames`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_hungarian_ci;

USE `minigames`;

CREATE TABLE IF NOT EXISTS `profil` (
  `user_id` INT NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(120) COLLATE utf8mb4_hungarian_ci NOT NULL,
  `username` VARCHAR(32) COLLATE utf8mb4_hungarian_ci DEFAULT NULL,
  `password_hash` VARCHAR(255) COLLATE utf8mb4_hungarian_ci NOT NULL,
  `join_date` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_profil_email` (`email`),
  KEY `idx_profil_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE IF NOT EXISTS `games` (
  `game_id` INT NOT NULL AUTO_INCREMENT,
  `game_name` VARCHAR(32) COLLATE utf8mb4_hungarian_ci NOT NULL,
  PRIMARY KEY (`game_id`),
  UNIQUE KEY `uq_games_name` (`game_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

CREATE TABLE IF NOT EXISTS `gamestats` (
  `gamestat_id` INT NOT NULL AUTO_INCREMENT,
  `user_id` INT NOT NULL,
  `game_id` INT NOT NULL,
  `points` INT NOT NULL DEFAULT 0,
  `runs` INT NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`gamestat_id`),
  UNIQUE KEY `uq_user_game` (`user_id`, `game_id`),
  KEY `idx_gamestats_game` (`game_id`),
  CONSTRAINT `fk_gamestats_user`
    FOREIGN KEY (`user_id`) REFERENCES `profil` (`user_id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_gamestats_game`
    FOREIGN KEY (`game_id`) REFERENCES `games` (`game_id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

INSERT IGNORE INTO `games` (`game_name`) VALUES
  ('Color'),
  ('Memory'),
  ('Reaction');
