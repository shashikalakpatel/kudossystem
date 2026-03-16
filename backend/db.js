const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./kudos.db");

db.serialize(() => {

db.run(`
CREATE TABLE IF NOT EXISTS users(
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT,
role TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS kudos(
id INTEGER PRIMARY KEY AUTOINCREMENT,
sender_id INTEGER,
receiver_id INTEGER,
message TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
is_visible BOOLEAN DEFAULT 1,
moderated_by INTEGER,
moderated_at DATETIME,
reason_for_moderation TEXT
)
`);

});

module.exports = db;