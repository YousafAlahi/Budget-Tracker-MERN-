import React, { useState, useEffect } from "react";
import axios from "axios";

const Summary = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await (
          await axios.get("http://localhost:8000/api/data")
        ).data;
        console.log(data);
        setTransactions(data);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, []);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;
  return (
    <>
      {loading ? (
        "isloadin..."
      ) : (
        <table class="table mt-5">
          <thead>
            <tr>
              <th>Total Income</th>
              <th>Total Expenses</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{income} </td>
              <td>{expense}</td>
              <td>{balance}</td>
            </tr>
          </tbody>
        </table>
      )}
    </>
  );
};

export default Summary;
