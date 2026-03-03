require("dotenv").config();
const express = require("express");//importing express
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

const app = express();//if no u cannot use app.use() and app.listen

app.use(cors());//frontend cannot connect
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

app.listen(5000,()=>{
  console.log(`server running on http://localhost:5000`);
});
//create express
//attach middleware
//connects routes
//starts server