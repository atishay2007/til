-- Seed sample rows
INSERT INTO students (reg_no, name, branch) VALUES
  ('24BCE1001', 'Atishay', 'CSE'),
  ('24BCE1002', 'Rohan', 'CSE');

INSERT INTO courses (code, title, credits) VALUES
  ('BCSE202L', 'Data Structures and Algorithms', 4),
  ('BCSE302L', 'Database Systems', 3);

INSERT INTO enrollments (student_id, course_id, attendance_pct) VALUES
  (1, 1, 88.50),
  (1, 2, 76.00),
  (2, 1, 92.00);

-- List each student's enrolled courses and attendance
SELECT
  s.reg_no,
  s.name,
  c.code,
  c.title,
  e.attendance_pct
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
ORDER BY s.reg_no, c.code;

-- Total credits per student
SELECT
  s.name,
  SUM(c.credits) AS total_credits
FROM enrollments e
JOIN students s ON s.id = e.student_id
JOIN courses c ON c.id = e.course_id
GROUP BY s.id, s.name;

-- Monthly expense breakdown by category
SELECT
  category,
  COUNT(*) AS entries,
  SUM(amount) AS total_spent
FROM expenses
GROUP BY category
ORDER BY total_spent DESC;
