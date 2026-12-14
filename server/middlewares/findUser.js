const User = require("../models/usersModel");

const findUser = async (req, res, next) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ ok: false, data: "missing required fields" });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });

  if (!user) {
    return res.status(401).json({ ok: false, data: "invalid credentials" });
  }

  req.user = user;
  next();
};

module.exports = findUser;
