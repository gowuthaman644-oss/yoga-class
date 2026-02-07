INSERT IGNORE INTO yoga_classes (name, time, instructor, capacity, enrolled, type, created_at, updated_at) VALUES
('Morning Hatha', '06:00 AM', 'Sarah Smith', 20, 5, 'Hatha', NOW(), NOW()),
('Evening Vinyasa', '06:00 PM', 'John Doe', 25, 12, 'Vinyasa', NOW(), NOW()),
('Power Yoga', '07:30 AM', 'Emily Davis', 15, 8, 'Power', NOW(), NOW());

INSERT IGNORE INTO members (name, email, phone, status, membership_type, join_date, created_at, updated_at) VALUES
('Alice Johnson', 'alice@example.com', '1234567890', 'Active', 'Premium', '2024-01-15', NOW(), NOW()),
('Bob Brown', 'bob@example.com', '0987654321', 'Active', 'Basic', '2024-02-01', NOW(), NOW()),
('Charlie Lee', 'charlie@example.com', '1122334455', 'Expired', 'Basic', '2023-11-20', NOW(), NOW());

INSERT IGNORE INTO payments (member_id, amount, plan, method, status, payment_date, created_at) VALUES
(1, 5000.00, 'Premium Monthly', 'UPI', 'Paid', '2024-02-15', NOW()),
(2, 2500.00, 'Basic Monthly', 'Card', 'Paid', '2024-02-01', NOW()),
(3, 2500.00, 'Basic Monthly', 'Cash', 'Overdue', '2024-01-20', NOW()),
(1, 5000.00, 'Premium Monthly', 'UPI', 'Paid', '2024-01-15', NOW());

INSERT IGNORE INTO users (username, password, email, role, created_at) VALUES 
('admin', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.IZCy4IC', 'admin@yogacenter.com', 'ADMIN', NOW());

-- Sample Attendance Records
INSERT IGNORE INTO attendance (member_id, class_id, attendance_date, status, check_in_time) VALUES
(1, 1, CURDATE(), 'Present', NOW()),
(2, 1, CURDATE(), 'Present', NOW()),
(1, 2, CURDATE() - INTERVAL 1 DAY, 'Present', NOW() - INTERVAL 1 DAY),
(2, 3, CURDATE() - INTERVAL 1 DAY, 'Absent', NOW() - INTERVAL 1 DAY),
(3, 1, CURDATE() - INTERVAL 2 DAY, 'Present', NOW() - INTERVAL 2 DAY);
