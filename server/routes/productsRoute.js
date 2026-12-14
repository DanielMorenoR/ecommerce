const { Router } = require("express");
const findProduct = require("../middlewares/findProduct");
const verifyToken = require("../middlewares/verifyToken");

const {
  create,
  findAll,
  findOne,
  update,
  remove,
} = require("../controllers/productsController");

const router = Router();

router.post("/create", verifyToken, create);
router.get("/find_all", findAll);
router.get("/find_one/:product_id", findProduct, findOne);
router.post("/update", verifyToken, findProduct, update);
router.post("/delete", verifyToken, findProduct, remove);

module.exports = router;
