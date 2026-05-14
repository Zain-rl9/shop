const express = require("express");
const db = require("../db");

const router = express.Router();

// GET all products (with optional ?search=)
router.get("/", async (req, res, next) => {
  try {
    const { search } = req.query;
    let rows;
    if (search) {
      const like = `%${search}%`;
      [rows] = await db.query(
        "SELECT * FROM products WHERE product_name LIKE ? OR description LIKE ? ORDER BY id DESC",
        [like, like]
      );
    } else {
      [rows] = await db.query("SELECT * FROM products ORDER BY id DESC");
    }
    res.json(rows);
  } catch (e) { next(e); }
});

// GET single
router.get("/:id", async (req, res, next) => {
  try {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e) { next(e); }
});

// POST create
router.post("/", async (req, res, next) => {
  try {
    const { product_name, description, price, quantity, image_url } = req.body;
    if (!product_name || price == null) {
      return res.status(400).json({ error: "product_name and price are required" });
    }
    const [result] = await db.query(
      "INSERT INTO products (product_name, description, price, quantity, image_url) VALUES (?, ?, ?, ?, ?)",
      [product_name, description || "", price, quantity || 0, image_url || null]
    );
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (e) { next(e); }
});

// PUT update
router.put("/:id", async (req, res, next) => {
  try {
    const { product_name, description, price, quantity, image_url } = req.body;
    await db.query(
      "UPDATE products SET product_name=?, description=?, price=?, quantity=?, image_url=? WHERE id=?",
      [product_name, description, price, quantity, image_url || null, req.params.id]
    );
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e) { next(e); }
});

// DELETE
router.delete("/:id", async (req, res, next) => {
  try {
    const [result] = await db.query("DELETE FROM products WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: "Not found" });
    res.json({ success: true });
  } catch (e) { next(e); }
});

module.exports = router;
