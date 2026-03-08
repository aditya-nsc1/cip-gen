-- SQL commands to seed the database with initial data for the Change Implementation Plan system

-- Insert initial change request data
INSERT INTO ChangeRequests (title, description, status, created_at, updated_at)
VALUES 
('Initial Change Request', 'This is the first change request to test the system.', 'Pending', NOW(), NOW()),
('Second Change Request', 'This change request is for adding a new feature.', 'Approved', NOW(), NOW()),
('Third Change Request', 'This change request is for fixing a bug.', 'Rejected', NOW(), NOW());

-- Insert initial user data
INSERT INTO Users (username, email, password, created_at)
VALUES 
('admin', 'admin@example.com', 'hashed_password', NOW()),
('user1', 'user1@example.com', 'hashed_password', NOW()),
('user2', 'user2@example.com', 'hashed_password', NOW());