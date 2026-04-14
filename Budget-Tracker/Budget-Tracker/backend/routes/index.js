const express = require("express");
const router = express.Router();

const { v4: uuidv4 } = require("uuid");

let Transactions = [];





//api to get all data from transactionList
router.get("/api/data", (req, res) => {
  res.status(200).json(Transactions);
});





// api to delte data from transactonList
router.delete("/api/data", (req, res) => {
  // console.log(req.body);
  const { id } = req.body;
  if (!id) {
    return res.status(400).json({ message: "ID is required" });
  }

  const filteredTransactions = Transactions.filter((Transactions) => Transactions.id !== id);
  if (filteredTransactions.length < Transactions.length) {
    
    res.status(200).json({ message: "Transaction deleted" });
    Transactions = filteredTransactions;
  } else {
    res.status(404).json({ message: "Transaction not found", Transactions });
  }
});






//api to add data in transactionList
router.post("/api/data", (req, res) => {
  const title = req.body.title;
  const amount = req.body.amount;
  const category = req.body.category;
  const type = req.body.type;

  if (!title) {
    return res.status(400).json({ message: "Invalid transaction data" });
  }

  const newTransactionData = {
    id: uuidv4(),
    title: title,
    amount: amount,
    category: category,
    type: type,
    date: new Date().toISOString(),
  };

  Transactions.push(newTransactionData);
  res.status(201).json(Transactions);
});




module.exports = router;
