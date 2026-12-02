CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  reg_no VARCHAR(16) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  branch VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  code VARCHAR(16) UNIQUE NOT NULL,
  title VARCHAR(120) NOT NULL,
  credits INT NOT NULL CHECK (credits > 0)
);

CREATE TABLE enrollments (
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  course_id INT REFERENCES courses(id) ON DELETE CASCADE,
  attendance_pct NUMERIC(5, 2) DEFAULT 100.00,
  PRIMARY KEY (student_id, course_id)
);

CREATE TABLE expenses (
  id SERIAL PRIMARY KEY,
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  category VARCHAR(40) NOT NULL,
  amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
  spent_on DATE NOT NULL DEFAULT CURRENT_DATE
);
