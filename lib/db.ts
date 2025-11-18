import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("jaap_counter.db");

db.execSync(`
  CREATE TABLE IF NOT EXISTS counter_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    count INTEGER NOT NULL,
    date TEXT NOT NULL
  );
`);

