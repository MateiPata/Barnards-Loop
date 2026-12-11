-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS barnards_loop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE barnards_loop;

DROP TABLE IF EXISTS sateliti;
DROP TABLE IF EXISTS misiuni;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- cod = valoarea folosită de filtrele din frontend (TIPURI_SATELITI din constants.js)
CREATE TABLE misiuni (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cod VARCHAR(30) NOT NULL UNIQUE,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE sateliti (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  misiune_id INT UNSIGNED NULL,
  nume VARCHAR(100) NOT NULL,
  mentenanta BOOLEAN NOT NULL DEFAULT FALSE,
  orbita ENUM('leo', 'meo', 'geo', 'heo', 'sso') NOT NULL DEFAULT 'leo',
  norad INT UNSIGNED NOT NULL DEFAULT 54900,
  altitudine DOUBLE NOT NULL DEFAULT 550,
  viteza DOUBLE NOT NULL DEFAULT 7.58,
  inclinatie DOUBLE NOT NULL DEFAULT 53,
  model VARCHAR(200) NOT NULL DEFAULT 'Necunoscut',
  operator VARCHAR(200) NOT NULL DEFAULT 'Necunoscut',
  locLansare VARCHAR(200) NOT NULL DEFAULT 'Necunoscut',
  anLansare SMALLINT UNSIGNED NOT NULL DEFAULT 2025,
  decommission SMALLINT UNSIGNED NOT NULL DEFAULT 2032,
  imagine VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_sateliti_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_sateliti_misiune
    FOREIGN KEY (misiune_id) REFERENCES misiuni (id) ON DELETE SET NULL,
  INDEX idx_sateliti_user (user_id)
);

-- Date initiale
INSERT INTO misiuni (id, cod, nume) VALUES
  (1, 'internet', 'Internet'),
  (2, 'comunicatii', 'Communications'),
  (3, 'positioning', 'Positioning'),
  (4, 'observare', 'Earth Imaging'),
  (5, 'weather', 'Weather'),
  (6, 'stiintific', 'Science'),
  (7, 'iot', 'IoT'),
  (8, 'custom', 'Custom');

-- Etapa 11: doi utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
-- Parola NU apare nicăieri în clar: doar hash-ul, care începe cu $2b$10$
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Operator', 'ana@barnards.local',
   '$2b$10$Oy01ZJBBYkacHlIHNtw/HOrQfAihxVQaSpelgYWobac6DJ8GUlo9C'),
  (2, 'Bogdan Operator', 'bogdan@barnards.local',
   '$2b$10$Oy01ZJBBYkacHlIHNtw/HOrQfAihxVQaSpelgYWobac6DJ8GUlo9C');

INSERT INTO sateliti
  (user_id, misiune_id, nume, mentenanta, orbita, norad, altitudine, viteza, inclinatie,
   model, operator, locLansare, anLansare, decommission, imagine)
VALUES
  (1, 1, 'AeroSat-1X', FALSE, 'leo', 54891, 550, 7.58, 53.2,
   'Eurostar-3000', 'SpaceX', 'Kennedy LC-39A', 2024, 2031,
   'https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=120&auto=format&fit=crop&q=80'),
  (1, 4, 'Sentinel-Alpha', TRUE, 'meo', 43120, 20200, 3.87, 56,
   'Galileo-FOC', 'ESA / Copernicus', 'Kourou ELA-3', 2021, 2030,
   'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=120&auto=format&fit=crop&q=80'),
  (1, 3, 'GeoRelay-01', FALSE, 'geo', 39845, 35786, 3.07, 8.5,
   'Eurostar-3000', 'Eutelsat / NASA', 'Kennedy LC-39A', 2019, 2034,
   'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=120&auto=format&fit=crop&q=80'),
  (2, 5, 'Helios-SSO-4', FALSE, 'sso', 58102, 780, 7.46, 98.5,
   'CubeSat-6U', 'NOAA / EUMETSAT', 'Vandenberg SLC-4E', 2025, 2032,
   'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=120&auto=format&fit=crop&q=80'),
  (2, 2, 'Molniya-Tundra-2', TRUE, 'heo', 41908, 18500, 4.01, 63.4,
   'Eurostar-3000', 'ArcticCom', 'Cape Canaveral SLC-40', 2020, 2028,
   'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=120&auto=format&fit=crop&q=80'),
  -- un satelit cu (misiune_id NULL), pentru LEFT JOIN
  (1, NULL, 'Prototip-Zero', FALSE, 'leo', 59001, 420, 7.66, 51.6,
   'CubeSat-6U', 'UNSTPB', 'Cape Canaveral SLC-40', 2026, 2029,
   'https://images.unsplash.com/photo-1581822261290-991b38693d1b?w=120&auto=format&fit=crop&q=80');