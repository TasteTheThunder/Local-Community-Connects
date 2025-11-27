-- -------------------------------------------------
-- Database: community_db
-- -------------------------------------------------

CREATE DATABASE IF NOT EXISTS community_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE community_db;

-- -------------------------------------------------
-- COMMUNITY TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS Community (
    community_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    area VARCHAR(100),
    pin VARCHAR(20),
    description TEXT,
    invite_code VARCHAR(50) UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------------
-- USER TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS User (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    bio TEXT,
    phone_number VARCHAR(20),
    avatar_color VARCHAR(50),
    role ENUM('admin','user') DEFAULT 'user',
    community_id INT DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (community_id) REFERENCES Community(community_id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------------
-- SERVICE TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS Service (
    service_id INT AUTO_INCREMENT PRIMARY KEY,
    requester_id INT NOT NULL,
    provider_id INT,
    service_type ENUM('requested','offered') NOT NULL,
    title VARCHAR(255),
    description TEXT,
    location VARCHAR(255),
    status ENUM('pending','completed') DEFAULT 'pending',
    request_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    completion_date DATETIME,
    community_id INT DEFAULT 1,
    FOREIGN KEY (requester_id) REFERENCES User(user_id) ON DELETE SET NULL,
    FOREIGN KEY (provider_id) REFERENCES User(user_id) ON DELETE SET NULL,
    FOREIGN KEY (community_id) REFERENCES Community(community_id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- -------------------------------------------------
-- ANNOUNCEMENT TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS Announcement (
    announcement_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    publish_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    expiry_date DATETIME,
    author_id INT,
    community_id INT DEFAULT 1,
    FOREIGN KEY (author_id) REFERENCES User(user_id) ON DELETE CASCADE,
    FOREIGN KEY (community_id) REFERENCES Community(community_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -------------------------------------------------
-- EVENT TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS Event (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date DATETIME NOT NULL,
    location VARCHAR(255),
    community_id INT DEFAULT 1,
    organizer_id INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (community_id) REFERENCES Community(community_id) ON DELETE RESTRICT,
    FOREIGN KEY (organizer_id) REFERENCES User(user_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- -------------------------------------------------
-- USER-EVENT JOIN TABLE
-- -------------------------------------------------
CREATE TABLE IF NOT EXISTS UserEvent (
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    join_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES User(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES Event(event_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
