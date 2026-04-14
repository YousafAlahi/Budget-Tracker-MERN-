// const express = require("express");
// const router = express.Router();
// const { v4: uuidv4 } = require("uuid");
// const transactionController = require('./addTransaction')
// let Transactions = [];

// //api to get all data from transactionList
// // router.get("/api/data", transactionController.get);

// //api to add data in transactionList
// router.post("/api/data", (req, res) => {
//   const title = req.body.title;
//   const amount = req.body.amount;
//   const category = req.body.category;
//   const type = req.body.type;

//   if (!title ) {
//     return res.status(400).json({ message: "Invalid transaction data dd" });
//   }

//   const newTransactionData = {
//     id: uuidv4(),
//     title: title,
//     amount: amount,
//     category: category,
//     type: type,
//     date: new Date().toISOString(),
//   };

//   Transactions.push(newTransactionData);
//   res.status(201).json(Transactions);
// });

// //api to delte data from transactonList
// router.delete("/api/data", (req, res) => {
//   const { id } = req.body;
//   Transactions = Transactions.filter((Transactions) => Transactions.id !== id);
//   res.status(200).json({ message: "Transaction deleted", data: Transactions });
// });


// module.exports = router;