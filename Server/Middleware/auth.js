const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {
  // Get token from header
  const token = req.header("x-auth-token");  // manual token from request headers
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });

  try {
    // Verify token
    const decoded = jwt.verify(token, "secretkey"); // same key used in authController
    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};