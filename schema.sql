-- =========================================================
-- Dr. Ramya's Multispeciality Dental Clinic
-- Database schema for the Appointment Booking feature
-- Run this in phpMyAdmin (Import tab, or the SQL tab) or via
-- the mysql command line.
-- =========================================================



CREATE TABLE IF NOT EXISTS appointments (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    full_name         VARCHAR(100)  NOT NULL,
    email             VARCHAR(150)  NOT NULL,
    phone             VARCHAR(20)   NOT NULL,
    age               INT           NOT NULL,
    gender            VARCHAR(10)   NOT NULL,
    treatment         VARCHAR(50)   NOT NULL,
    appointment_date  DATE          NOT NULL,
    appointment_time  TIME          NOT NULL,
    message           TEXT          NULL,
    created_at        TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
