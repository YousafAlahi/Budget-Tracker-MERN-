import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary.js";
import TransactionChart from "./components/TransactionChart";
import Menu from "./components/Menu.jsx";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<TransactionForm />} />
        <Route path="/list" element={<TransactionList />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/TransactionChart" element={<TransactionChart />} />
      </Routes>
    </>
  );
}

export default App;
