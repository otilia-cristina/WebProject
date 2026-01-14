import { initDB } from "../lib/db.js";

async function seed() {
  const db = await initDB();

  await db.run("DELETE FROM products");

  const products = [
    { name: "Tricou", price: 50, description: "Tricou din bumbac 100%" },
    { name: "Pantaloni", price: 120, description: "Pantaloni confortabili" },
    { name: "Rucsac", price: 80, description: "Rucsac rezistent" },
    { name: "Șapcă", price: 40, description: "Șapcă sport" }
  ];

  for (const p of products) {
    await db.run(
      "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
      p.name,
      p.price,
      p.description
    );
  }

  console.log("Produsele au fost adăugate cu succes!");
}

seed();

