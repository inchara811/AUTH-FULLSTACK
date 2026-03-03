const jwt = require("jsonwebtoken");

function auth(req, res, next) {

  const header = req.headers.authorization;

  if (!header) {//if empty or not defined 
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];//extract

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });//403-forbidden -user tried but not allowed
  }
}

module.exports = auth;