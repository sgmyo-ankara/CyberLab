CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL
);

INSERT INTO users (username, password)
VALUES
('admin', 'SuperSecret123'),
('ayse', '123456'),
('mehmet', 'sifre123'),
('evil_agent', 'PM{SQLITE_INJECTION_SUCCESS}');
