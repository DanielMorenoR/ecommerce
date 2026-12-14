const Product = require("../models/productsModel.js");

const create = async (req, res) => {
  const { name, price, description, image, stock } = req.body;
  if (!name || price === undefined || !description) {
    return res.status(400).json({ ok: false, data: "missing required fields" });
  }
  const newProduct = await Product.create({
    name,
    price,
    description,
    image,
    stock,
  });
  res.status(201).json({ ok: true, data: newProduct });
};

const findAll = async (req, res) => {
  const products = await Product.find();
  res.status(200).json({ ok: true, data: products });
};

const findOne = (req, res) => {
  res.json({ ok: true, data: req.product });
};

const update = async (req, res) => {
  const { _id, ...changes } = req.body;

  req.product.set(changes);
  await req.product.save();

  res.json({ ok: true, data: req.product });
};

const remove = async (req, res) => {
  await req.product.deleteOne();
  res.json({ ok: true, data: req.product });
};

module.exports = { create, findAll, findOne, update, remove };
