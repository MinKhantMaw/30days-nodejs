import { Database, DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");

// execute sql statements to create tables and insert data
db.exec(`
    CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
       password TEXT NOT NULL,
    );

    // INSERT INTO users (username, password) VALUES
    //     ('Alice', 'password1'),
    //     ('Bob', 'password2')
    // `);

db.exec(`
    CREATE TABLE todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        task TEXT NOT NULL,
        completed BOOLEAN NOT NULL DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id)
    );

    // INSERT INTO todos (user_id, task, content) VALUES
    //     (1, 'First Todo', 'This is the first todo by Alice.'),
    //     (2, 'Second Todo', 'This is the second todo by Bob.')
    // `);

export default db;
