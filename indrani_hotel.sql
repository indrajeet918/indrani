CREATE DATABASE IF NOT EXISTS indrani_hotel
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE indrani_hotel;

CREATE TABLE IF NOT EXISTS bookings (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    adults TINYINT UNSIGNED NOT NULL,
    children TINYINT UNSIGNED NOT NULL DEFAULT 0,
    room_type ENUM('Deluxe', 'Executive', 'Presidential Suite') NOT NULL,
    special_request TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO bookings
    (full_name, email, phone, check_in, check_out, adults, children, room_type, special_request)
VALUES
    ('Amit Sharma', 'amit.sharma@example.com', '+91 98765 43210', '2026-07-10', '2026-07-13', 2, 1, 'Executive', 'Need airport pickup and a quiet room.');
