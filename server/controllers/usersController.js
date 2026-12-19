const User = require("../models/usersModel.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ ok: false, data: "missing required fields" });
  }
  const exist = await User.findOne({ email: email.toLowerCase() });
  if (exist) {
    return res.status(409).json({ ok: false, data: "user already exist" });
  }
  const hash = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    email,
    password: hash,
    admin: false,
  });
  res.status(201).json({ ok: true, data: newUser.email });
};

const login = async (req, res) => {
  const { password } = req.body;
  const match = await bcrypt.compare(password, req.user.password);
  if (!match) {
    return res.status(401).json({ ok: false, data: "invalid credentials" });
  }
  const token = jwt.sign(
    { id: req.user._id, admin: req.user.admin },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  res.json({ ok: true, data: token });
};

module.exports = { register, login };
