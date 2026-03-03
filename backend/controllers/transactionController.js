const pool = require("../db");

/* ADD TRANSACTION */
exports.addTransaction = async (req, res) => {
  console.log("User ID:", req.user.id);
  console.log("Month received:", req.query.month);
  const userId = req.user.id;
  const { amount, type, category,created_at } = req.body;

  try {
    const newTransaction = await pool.query(
      `INSERT INTO transactions (user_id, amount, type, category,created_at)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        userId,
        Number(amount),
        type.trim(),
        category.trim(),
        created_at || new Date()
      ]
    );

    res.json(newTransaction.rows[0]);

  } catch (error) {
    res.status(500).json({ message: "Error adding transaction" });
  }
};

/* GET TRANSACTIONS */
exports.getTransactions = async (req, res) => {
  const userId = req.user.id;
  const { month } = req.query;

  try {
    let query;
    let values;

    if (month) {
      query = `
        SELECT * FROM transactions
        WHERE user_id = $1
        AND TO_CHAR(created_at, 'YYYY-MM') = $2
        ORDER BY id DESC
      `;
      values = [userId, month];
    } else {
      query = `
        SELECT * FROM transactions
        WHERE user_id = $1
        ORDER BY id DESC
      `;
      values = [userId];
    }

    const transactions = await pool.query(query, values);

    res.json(transactions.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching transactions" });
  }
};

/* DELETE */
exports.deleteTransaction = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      "DELETE FROM transactions WHERE id = $1 AND user_id = $2",//can delete only there transaction 
      [id, req.user.id]
    );

    res.json({ message: "Transaction deleted" });

  } catch (error) {
    res.status(500).json({ message: "Error deleting transaction" });
  }
};

  exports.getMonthlyReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT 
        TO_CHAR(created_at, 'YYYY-MM') AS month,
        SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
        SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense
      FROM transactions
      WHERE user_id = $1
      GROUP BY month
      ORDER BY month ASC;
      `,
      [userId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error generating report" });
  }

};

  exports.deleteAllTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log("DELETE ALL called for user:", userId);

    const result = await pool.query(
      "DELETE FROM transactions WHERE user_id = $1 RETURNING *",
      [userId]
    );

    console.log("Deleted rows:", result.rowCount);

    res.json({ message: "All transactions deleted" });

  } catch (error) {
    console.log("🔥 DELETE ALL ERROR FULL:");
    console.log(error);
    res.status(500).json({ message: "Error deleting transactions" });
  }
};