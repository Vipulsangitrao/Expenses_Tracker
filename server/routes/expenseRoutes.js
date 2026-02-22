const express = require("express");
const expenseController = require("../conntrollers/expenseController");

const router = express.Router();

router
.get("/", expenseController.getAllExpenses)
.post("/",expenseController.createExpense);

router.put("/:id",expenseController.updateExpense).delete("/:id", expenseController.deleteExpense);
module.exports=router;