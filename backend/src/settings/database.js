import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

export async function openDB() {
  const db = await open({
    filename: path.resolve("db.sqlite"),
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      classroom TEXT CHECK(classroom IN ('1A','1B','2A','2B','3A','3B')) NOT NULL
    )
  `);

  return db;
}
