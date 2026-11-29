-- ========================================================
-- HAMPCO, Inc. MySQL Database Setup Script
-- Database: hampcoinc_carrie
-- User:     hampcoinc_keisha
-- ========================================================

-- 1. Site dynamic data (Popup announcements, events, galleries, site content)
-- NOTE: All events are stored as a JSON array under section_key = 'events'.
CREATE TABLE IF NOT EXISTS `hampco_site_data` (
    `section_key` VARCHAR(64) NOT NULL PRIMARY KEY,
    `content` LONGTEXT NOT NULL,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Contact form visitor inquiries
CREATE TABLE IF NOT EXISTS `hampco_contacts` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(255) NOT NULL,
    `email` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(100) DEFAULT NULL,
    `message` TEXT NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================================
-- How Events are structured in MySQL:
-- To insert or update events in MySQL directly via phpMyAdmin:
-- Update the 'events' row in `hampco_site_data` with a valid JSON array:
-- [
--   {
--     "id": "event_1",
--     "title": "Summer Youth Art Classes",
--     "date": "2026-06-15",
--     "endDate": "2026-07-20",
--     "time": "1:00 - 3:00 PM",
--     "location": "HAMPCO Office, Monroe, LA",
--     "description": "Nurturing creative minds.",
--     "category": "Arts & Culture"
--   }
-- ]
-- ========================================================

