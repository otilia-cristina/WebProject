import sqlite3 from "sqlite3";
import { open } from "sqlite";


export async function openDB() {
  return open({
    filename: "./cursor-shop.db",
    driver: sqlite3.Database,
  });
}

// Functie pentru initializarea bazei de date
export async function initDB() {
  const db = await openDB();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      price REAL,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      quantity INTEGER
    );
  `);
  return db;
}
