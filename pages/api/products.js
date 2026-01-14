import { initDB } from "../../lib/db.js";

//preluarea produselor
export default async function handler(req, res) {
  const db = await initDB(); //initializarea BD

  
  if (req.method === "GET") { //cerere de citire date (get) - metoda HTTP
    const products = await db.all("SELECT * FROM products"); //preluarea tuturor produselor
    res.status(200).json(products); 
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
