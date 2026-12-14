const { Router } = require("express");
const findUser = require("../middlewares/findUser.js");
const verifyToken = require("../middlewares/verifyToken.js");
const { register, login } = require("../controllers/usersController.js");
const router = Router();

router.get("/verify_token", verifyToken, (req, res) => {
  res.json({ ok: true, data: req.auth });
});
router.post("/register", register);
router.post("/login", findUser, login);

module.exports = router;
