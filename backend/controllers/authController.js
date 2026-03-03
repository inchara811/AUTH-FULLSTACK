const pool = require("../db");
const jwt = require("jsonwebtoken");

/* REGISTER */
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "User already registered" });
    }
   

    const newUser = await pool.query(
      "INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *",
      [name, email.toLowerCase(), password]
    );

    res.json(newUser.rows[0]);

  } catch (error) {
    console.error("Register error:",error);
    res.status(500).json({ message: "Registration error" });
  }
};

/* LOGIN */
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await pool.query(
      "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.rows[0].password !== password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const loggedUser = user.rows[0];

    const token = jwt.sign(
      { id: loggedUser.id, email: loggedUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      user: {
        id: loggedUser.id,
        name: loggedUser.name,
        email: loggedUser.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Login error" });
  }
};