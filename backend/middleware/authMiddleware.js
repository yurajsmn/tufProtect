const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // 1. Check if authorization header is present and starts with 'Bearer'
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1]; // Extract token from "Bearer <token>"

      // 2. Verify token signature
      const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

      // 3. Attach decoded userId to the request object
      req.userId = decoded.userId;
      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      return res.status(401).json({ message: 'Not authorized, token invalid or expired' });
    }
  }

  // 4. Return 401 if token is missing
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, token missing' });
  }
};

module.exports = protect;
