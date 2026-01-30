const env = require('dotenv');
env.config();
const User = require("../models/user")
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.SECRET_KEY

const authenticateUser = (roles) => async(req, res, next) => {
  // Extract the token from the request headers
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ message: 'Un authorized' });
  }
  const token = authorization.replace("Bearer ", ``);
  
  if (!token) {

    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    // Verify and decode the token
    const decoded = await jwt.verify(token, SECRET_KEY);
    const user = await User.findById(decoded.user._id)
    // Check if the user's role is included in the allowed roles
    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authenticateUser;