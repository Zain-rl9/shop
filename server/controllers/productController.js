const Product = require("../models/productModel");

exports.getAll = async (_req, res, next) => {
  try { res.json(await Product.findAll()); } catch (e) { next(e); }
};
exports.getOne = async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: "Not found" });
    res.json(p);
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const { product_name, description } = req.body;
    if (!product_name) return res.status(400).json({ error: "product_name required" });
    res.status(201).json(await Product.create({ product_name, description }));
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const { product_name, description } = req.body;
    res.json(await Product.update(req.params.id, { product_name, description }));
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try { await Product.remove(req.params.id); res.json({ success: true }); } catch (e) { next(e); }
};
