const { isValidObjectId } = require("mongoose");
const Product = require("../models/productsModel");

const findProduct = async (req, res, next) => {
  const id = req.params.product_id || req.body?._id;

  if (!isValidObjectId(id)) {
    return res.status(400).json({ ok: false, data: "invalid id" });
  }

  const product = await Product.findById(id);

  if (!product) {
    return res
      .status(404)
      .json({ ok: false, data: "the product doesn't exist" });
  }

  req.product = product;
  next();
};

module.exports = findProduct;
