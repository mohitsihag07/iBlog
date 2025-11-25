const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json("No token provided");

    const decoded = jwt.verify(token, "asdfghjkl");

    // FIX 1: set req.user object
    req.user = { id: decoded.userId };

    // FIX 2: also keep this for backward compatibility
    req.userId = decoded.userId;

    next();
  } catch (err) {
    return res.status(401).json("Invalid token");
  }
};
