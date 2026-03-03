const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  addTransaction,
  getTransactions,
  deleteTransaction,
  getMonthlyReport,
  deleteAllTransactions
} = require("../controllers/transactionController");

router.delete("/delete-all", auth, deleteAllTransactions);
router.get("/monthly-report", auth, getMonthlyReport);
router.post("/", auth, addTransaction);//route1
router.get("/", auth, getTransactions);//route2

router.delete("/:id", auth, deleteTransaction);


module.exports = router;