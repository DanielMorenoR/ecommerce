const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (!payload.admin) {
      return res.status(403).json({ ok: false, data: "forbidden" });
    }

    req.auth = payload;
    next();
  } catch {
    res.status(401).json({ ok: false, data: "invalid token" });
  }
};

module.exports = verifyToken;
