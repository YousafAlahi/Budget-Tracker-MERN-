import React, { useState } from "react";
import axios from "axios";
import "../styles/form.css";

const TransactionForm = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("Form submitted");
    const transaction = {
      title: title,
      amount: parseFloat(amount),
      category: category,
      type: type,
    };

    axios
      .post("http://localhost:8000/api/data", transaction)
      .then((response) => console.log(response))
      .catch((err) => console.error(err));

    // addTransaction(transaction);
    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <>
      <div class="container mt-5">
        <div class="row d-flex justify-content-center align-items-center">
          <div class="col-md-8">
            <form id="TransactionForm" onSubmit={handleSubmit}>
              <h1 id="Heading">Transaction Form</h1>

              <div class="tab mb-4">
                <input
                  type="text"
                  placeholder="Enter Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div class="tab mb-4">
                <input
                  type="number"
                  placeholder="Enter Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                />
              </div>
              <div class="tab mb-4">
                <input
                  type="text"
                  placeholder="Enter Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>
              <div class="tab mb-6">
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="income" selected>
                    Income
                  </option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <button type="submit" className="mt-5 form_btn">
                Add Transaction
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default TransactionForm;
