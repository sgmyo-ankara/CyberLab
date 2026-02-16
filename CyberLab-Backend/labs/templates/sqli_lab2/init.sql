DROP TABLE IF EXISTS users;

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL
);

INSERT INTO users (username, password) VALUES ('admin', 'supersecret');
INSERT INTO users (username, password) VALUES ('enes', '123456');
INSERT INTO users (username, password) VALUES ('test', 'test123');

-- Başarılı SQL Injection sonrası gösterilecek FLAG
CREATE TABLE flags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    value TEXT NOT NULL
);

INSERT INTO flags (value) VALUES ('PM{SQLI_LOGIN_BYPASS_SUCCESS}');
