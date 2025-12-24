// middleware/verifyToken.js
import jwt from "jsonwebtoken";

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.token || req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Access Denied: No token provided" });

  const token = authHeader.split(" ")[1]; // Format: "Bearer <token>"

  if (!token) return res.status(401).json({ message: "Access Denied: Invalid token format" });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified; // attach user info to request
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid or expired token" });
  }
};
