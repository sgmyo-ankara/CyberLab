------------------------------------------------------------
--  TEMPLATES (PRIVATE DOCKER REGISTRY)
------------------------------------------------------------
CREATE TABLE templates (
    name VARCHAR PRIMARY KEY,
    docker_image VARCHAR NOT NULL,
    description TEXT,
    default_timeout INT NOT NULL,
    category VARCHAR,
    internal_port INT NOT NULL DEFAULT 80
);

-- PRIVATE REGISTRY LABS
INSERT INTO templates
(name, docker_image, description, default_timeout, category, internal_port)
VALUES
(
  'sqlite-lab',
  'localhost:5000/sqlite-lab',
  'SQLite tabanlı SQL Injection eğitim laboratuvarı.',
  60,
  'web',
  80
),
(
  'login-sqli-lab',
  'localhost:5000/sqli-login-lab',
  'Login ekranında SQL Injection zafiyeti bulunan temel web laboratuvarı.',
  60,
  'web',
  80
);



------------------------------------------------------------
--  USERS (FIREBASE UID BASED)
------------------------------------------------------------
CREATE TABLE users (
    user_id VARCHAR PRIMARY KEY,           -- Firebase UID
    username TEXT UNIQUE,
    avatar_url TEXT,
    score INT NOT NULL DEFAULT 0,
    rank VARCHAR NOT NULL DEFAULT 'Newcomer',
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    email_verified BOOLEAN DEFAULT FALSE
);



------------------------------------------------------------
--  RANKING SYSTEM
------------------------------------------------------------
CREATE TABLE ranking_levels (
    rank VARCHAR PRIMARY KEY,
    min_score INT NOT NULL,
    max_score INT NOT NULL
);

INSERT INTO ranking_levels (rank, min_score, max_score) VALUES
('Newcomer', 0, 99),
('Bronze', 100, 299),
('Silver', 300, 599),
('Gold', 600, 999),
('Diamond', 1000, 9999999);



------------------------------------------------------------
--  LAB INSTANCES (EPHEMERAL RUNTIME)
------------------------------------------------------------
CREATE TABLE labs (
    id VARCHAR PRIMARY KEY,
    user_id VARCHAR NOT NULL,
    template_name VARCHAR NOT NULL REFERENCES templates(name) ON DELETE CASCADE,
    subdomain VARCHAR NOT NULL,
    port INT NOT NULL,
    container_name VARCHAR NOT NULL,
    status VARCHAR NOT NULL,
    created_at TIMESTAMP NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    last_restart TIMESTAMP,

    CONSTRAINT labs_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

CREATE INDEX ix_labs_user_id ON labs (user_id);



------------------------------------------------------------
--  LAB FLAGS (PER TEMPLATE)
------------------------------------------------------------
CREATE TABLE lab_flags (
    id SERIAL PRIMARY KEY,
    template_name VARCHAR NOT NULL REFERENCES templates(name) ON DELETE CASCADE,
    flag TEXT NOT NULL,
    label VARCHAR,                    -- user / root / bonus
    points INT NOT NULL DEFAULT 50,
    is_required BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_lab_flags_template ON lab_flags (template_name);



------------------------------------------------------------
--  SOLVED FLAGS
------------------------------------------------------------
CREATE TABLE solved_flags (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    flag_id INT NOT NULL REFERENCES lab_flags(id) ON DELETE CASCADE,
    points_awarded INT NOT NULL,
    solved_at TIMESTAMP NOT NULL DEFAULT NOW(),

    UNIQUE (user_id, flag_id)
);

CREATE INDEX idx_solved_flags_user ON solved_flags (user_id);
CREATE INDEX idx_solved_flags_flag ON solved_flags (flag_id);



------------------------------------------------------------
--  FLAG SEED DATA
------------------------------------------------------------
INSERT INTO lab_flags (template_name, flag, label, points) VALUES
('sqlite-lab', 'CL{sqlite-sqli-basic}', 'user', 50),
('login-sqli-lab', 'CL{login-sqli-bypass}', 'user', 60);