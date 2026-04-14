import React, { useState, useEffect } from "react";
import axios from "axios";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const a = 112;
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
  const deleteTransaction = (id) => {
    async function fetchData() {
      try {
        const response = await axios.delete("http://localhost:8000/api/data", {
          data: { id: id },
        });
        if (response.status === 200) {
          setTransactions(transactions.filter((t) => t.id !== id));
        }
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  };
  return (
    <div class="h-100">
      {loading ? (
        "Loading..."
      ) : transactions.length === 0 ? (
        <p>No transactions available.</p>
      ) : (
        <table class="table mt-5 overflow-scroll">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              <th>Control</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.title} </td>
                <td>{t.amount} </td>
                <td>{t.category} </td>
                <td>{t.type} </td>
                <td>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="px-3 bg-danger border-0 rounded-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TransactionList;
