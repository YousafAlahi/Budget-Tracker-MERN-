import React, { useState, useEffect } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);
import axios from "axios";

const TransactionChart = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get("http://localhost:8000/api/data");
        setTransactions(response.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    }
    fetchData();
  }, []);

  const categories = [...new Set(transactions.map((t) => t.category))];
  const data = categories.map((category) =>
    transactions
      .filter((t) => t.category === category && t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const total = data.reduce((acc, value) => acc + value, 0);

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f9f9f9" }}
    >
      <div style={{ width: "400px" }}>
        {loading ? (
          "Loading..."
        ) : transactions.length === 0 ? (
          <p>No data available for chart.</p>
        ) : (
          <Pie
            data={{
              labels: categories,
              datasets: [
                {
                  data,
                  backgroundColor: [
                    "#FF6384",
                    "#36A2EB",
                    "#FFCE56",
                    "#4CAF50",
                    "#FF9800",
                  ],
                  hoverBackgroundColor: [
                    "#FF80A5",
                    "#5AB4F4",
                    "#FFD877",
                    "#68D890",
                    "#FFB347",
                  ],
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: "top",
                },
                tooltip: {
                  callbacks: {
                    label: (tooltipItem) => {
                      const value = tooltipItem.raw;
                      const percentage = ((value / total) * 100).toFixed(2);
                      const label = tooltipItem.label;
                      return `${label}: $${value} (${percentage}%)`;
                    },
                  },
                },
                datalabels: {
                  display: true,
                  formatter: (value, context) => {
                    const percentage = ((value / total) * 100).toFixed(2);
                    return `${
                      context.chart.data.labels[context.dataIndex]
                    } (${percentage}%)`;
                  },
                  color: "#fff",
                  font: {
                    weight: "bold",
                  },
                },
              },
              maintainAspectRatio: false,
            }}
          />
        )}
      </div>
    </div>
  );
};

export default TransactionChart;
