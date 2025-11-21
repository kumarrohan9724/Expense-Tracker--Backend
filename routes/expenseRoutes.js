const express = require("express");
const router = express.Router();

const { addExpense, getExpenses } = require("../controllers/expenseController");

router.post("/add", addExpense);
router.get("/list", getExpenses);

module.exports = router;
