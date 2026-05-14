const db = require("../db");

module.exports = {
  async findAll() {
    const [rows] = await db.query("SELECT * FROM product ORDER BY id DESC");
    return rows;
  },
  async findById(id) {
    const [rows] = await db.query("SELECT * FROM product WHERE id = ?", [id]);
    return rows[0];
  },
  async create({ product_name, description }) {
    const [r] = await db.query(
      "INSERT INTO product (product_name, description) VALUES (?, ?)",
      [product_name, description || ""]
    );
    return { id: r.insertId, product_name, description };
  },
  async update(id, { product_name, description }) {
    await db.query(
      "UPDATE product SET product_name = ?, description = ? WHERE id = ?",
      [product_name, description || "", id]
    );
    return { id: Number(id), product_name, description };
  },
  async remove(id) {
    await db.query("DELETE FROM product WHERE id = ?", [id]);
  },
};
