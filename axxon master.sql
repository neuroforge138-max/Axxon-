CREATE DATABASE IF NOT EXISTS axxon_db;
USE axxon_db;

-- 1. Administrative Controls (Ahmad's Access)
CREATE TABLE admin_controls (
    id INT PRIMARY KEY DEFAULT 1,
    passcode VARCHAR(10) DEFAULT '2712',
    admin_email VARCHAR(100) DEFAULT 'neuroforge138@gmail.com',
    -- Master Wallets
    usdt_addr VARCHAR(100) DEFAULT 'TPru9KNWeLS5dquVu5tinfGASSnsZSx5se',
    btc_addr VARCHAR(100) DEFAULT '1BAvjcsrPVFrZXBYeYQ5fVtEYgTwDNuJCk',
    eth_addr VARCHAR(100) DEFAULT '0xbc18622035C729DD78b2B8c1e2D19F98a4a2050e',
    sol_addr VARCHAR(100) DEFAULT 'AUWtLWdfH85Kx7aGW3Yew21cjCchRWy8R6vKWt6hizY3'
);

-- 2. Client Management
CREATE TABLE clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    wallet_address VARCHAR(100) UNIQUE,
    plan_tier ENUM('None', 'Basic', 'Spark', 'Super', 'King', 'Ultra') DEFAULT 'None',
    messages_used INT DEFAULT 0,
    max_messages INT DEFAULT 0,
    bots_count INT DEFAULT 0,
    bot_status BOOLEAN DEFAULT TRUE, -- Ahmad can toggle this OFF to kill a bot
    expiry_date DATETIME
);

-- Initialize Ahmad's settings
INSERT INTO admin_controls (id) VALUES (1);
