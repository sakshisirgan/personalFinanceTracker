import { useState, useEffect } from "react";
import { getTransactions } from "./api";
import Home from "./pages/Home";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const { data } = await getTransactions();
      setTransactions(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="App">
      <Home transactions={transactions} setTransactions={setTransactions} fetchTransactions={fetchTransactions}/>
    </div>
  );
}

export default App;
