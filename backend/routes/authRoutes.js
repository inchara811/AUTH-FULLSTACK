const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");//register and login are destructing from the exported objects take register and the login

router.post("/register", register);
router.post("/login", login);

module.exports = router;


