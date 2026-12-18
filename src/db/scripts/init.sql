CREATE TABLE authors (
  author_id SERIAL PRIMARY KEY,
  author_name VARCHAR(50) NOT NULL
);

CREATE TABLE books (
  book_id SERIAL PRIMARY KEY,
  book_name VARCHAR(100),
  author_id INT NOT NULL,
  
  FOREIGN KEY (author_id) REFERENCES authors (author_id) ON DELETE CASCADE
);

CREATE TABLE clients (
  client_id SERIAL PRIMARY KEY,
  client_name VARCHAR(30) NOT NULL UNIQUE,
  client_pswd TEXT NOT NULL,
  client_description VARCHAR(100) DEFAULT NULL,
  registered_at TIMESTAMPTZ NOT NULL DEFAULT NOW()

);

CREATE TABLE statistics (
  stat_id SERIAL PRIMARY KEY,
  client_id INT NOT NULL,
  book_id INT NOT NULL ,
  current_status VARCHAR(20) NOT NULL DEFAULT 'В процессе' CHECK (current_status IN ('Прочитано', 'Брошено', 'В процессе')),
  mark TEXT DEFAULT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ended_at TIMESTAMPTZ DEFAULT NULL,

  FOREIGN KEY (client_id) REFERENCES clients (client_id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books (book_id) ON DELETE CASCADE,

  UNIQUE (client_id, book_id)
);