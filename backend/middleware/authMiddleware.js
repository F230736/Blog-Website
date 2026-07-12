const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({
      message: "Access denied. No token provided."
    });
  }

  try {
    // Remove "Bearer " prefix if present
    const tokenValue = token.startsWith("Bearer ") ? token.slice(7) : token;
    
    const decoded = jwt.verify(tokenValue, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};