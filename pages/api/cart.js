import { initDB } from "../../lib/db.js";

export default async function handler(req, res) {
  const db = await initDB();

  try {
    if (req.method === "GET") { //preluare cos
      //returneaza cosul cu informatii despre produse
      const cart = await db.all(`
        SELECT cart.id, products.name, products.price, cart.quantity
        FROM cart
        JOIN products ON cart.product_id = products.id
      `);
      return res.status(200).json(cart);
    }

    if (req.method === "POST") { //adaugare produs
      const { product_id, quantity } = req.body;
      const exists = await db.get("SELECT * FROM cart WHERE product_id = ?", product_id);
      if (exists) {
        await db.run("UPDATE cart SET quantity = quantity + ? WHERE product_id = ?", quantity, product_id);
      } else {
        await db.run("INSERT INTO cart (product_id, quantity) VALUES (?, ?)", product_id, quantity);
      }
      const cart = await db.all(`
        SELECT cart.id, products.name, products.price, cart.quantity
        FROM cart
        JOIN products ON cart.product_id = products.id
      `);
      return res.status(200).json(cart);
    }

    if (req.method === "PUT") { //modificarea cantitatii
      const { id, quantity } = req.body;
      if (quantity <= 0) {
        await db.run("DELETE FROM cart WHERE id = ?", [id]);
      } else {
        await db.run("UPDATE cart SET quantity = ? WHERE id = ?", [quantity, id]);
      }
      const cart = await db.all(`
        SELECT cart.id, products.name, products.price, cart.quantity
        FROM cart
        JOIN products ON cart.product_id = products.id
      `);
      return res.status(200).json(cart);
    }

    if (req.method === "DELETE") { //sterge produsul sau golire cos
      const { id } = req.body;
      if (id) {
        await db.run("DELETE FROM cart WHERE id = ?", [id]);
      } else {
        await db.run("DELETE FROM cart");
      }
      const cart = await db.all(`
        SELECT cart.id, products.name, products.price, cart.quantity
        FROM cart
        JOIN products ON cart.product_id = products.id
      `);
      return res.status(200).json(cart);
    }

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
