-- Classes
INSERT IGNORE INTO yoga_classes (name, time, instructor, capacity, enrolled, type, created_at, updated_at) VALUES
('Morning Hatha', '06:30 AM', 'Guru Sharma', 20, 18, 'Hatha', NOW(), NOW()),
('Vinyasa Flow', '07:00 AM', 'Aditi Desai', 15, 12, 'Vinyasa', NOW(), NOW()),
('Power Yoga', '07:00 PM', 'Tara Verma', 18, 18, 'Power', NOW(), NOW()),
('Evening Vinyasa', '05:00 PM', 'Diya Rao', 20, 15, 'Vinyasa', NOW(), NOW()),
('Yin Yoga', '08:00 PM', 'Maya Rao', 10, 8, 'Yin', NOW(), NOW());

-- Members
INSERT IGNORE INTO members (name, email, phone, status, membership_type, join_date, created_at, updated_at) VALUES
('Aarav Sharma', 'aarav.sharma@email.com', '+91 98765 43210', 'Active', 'Premium', '2025-02-15', NOW(), NOW()),
('Priya Patel', 'priya.patel@email.com', '+91 98123 45678', 'Active', 'Basic', '2024-08-01', NOW(), NOW()),
('Rohan Mehta', 'rohan.mehta@email.com', '+91 98765 54321', 'Expired', 'Premium', '2024-11-10', NOW(), NOW()),
('Ananya Reddy', 'ananya.reddy@email.com', '+91 98765 98765', 'Active', 'Basic', '2024-12-15', NOW(), NOW()),
('Vikram Singh', 'vikram.singh@email.com', '+91 91234 56789', 'Active', 'Premium', '2025-01-20', NOW(), NOW()),
('Kavya Iyer', 'kavya.iyer@email.com', '+91 98765 12345', 'Active', 'Basic', '2024-12-05', NOW(), NOW());

-- Payments
INSERT IGNORE INTO payments (member_id, amount, plan, method, status, payment_date, created_at) VALUES
(1, 5000.00, 'Premium Monthly', 'UPI', 'Paid', '2026-02-01', NOW()),
(2, 3000.00, 'Basic Monthly', 'Card', 'Paid', '2026-01-28', NOW()),
(3, 5000.00, 'Premium Monthly', 'Cash', 'Overdue', '2026-01-15', NOW()),
(4, 5000.00, 'Premium Monthly', 'UPI', 'Paid', '2026-01-25', NOW()),
(5, 3000.00, 'Basic Monthly', 'UPI', 'Pending', '2026-02-02', NOW());



-- Attendance
INSERT IGNORE INTO attendance (member_id, class_id, attendance_date, status, check_in_time) VALUES
(1, 1, CURDATE(), 'Present', NOW()),
(2, 2, CURDATE(), 'Present', NOW()),
(5, 3, CURDATE() - INTERVAL 1 DAY, 'Present', NOW() - INTERVAL 1 DAY),
(6, 4, CURDATE() - INTERVAL 1 DAY, 'Present', NOW() - INTERVAL 1 DAY);
