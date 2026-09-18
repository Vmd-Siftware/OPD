CREATE DATABASE IF NOT EXISTS hospital_opd CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hospital_opd;

CREATE TABLE IF NOT EXISTS app_state (
  state_key VARCHAR(50) PRIMARY KEY,
  state_json JSON NOT NULL,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO app_state (state_key, state_json) VALUES
('data','[]'),
('deletedData','[]'),
('departments','{}'),
('settings','{}'),
('prescriptions','{}')
ON DUPLICATE KEY UPDATE state_key=VALUES(state_key);
