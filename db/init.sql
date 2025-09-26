CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  position VARCHAR(100) NOT NULL,
  salary DECIMAL(10,2) NOT NULL
);

INSERT INTO employees (name, position, salary) VALUES
('Alice Johnson', 'Software Engineer', 70000),
('Bob Smith', 'Product Manager', 85000),
('Carol White', 'Designer', 60000);
