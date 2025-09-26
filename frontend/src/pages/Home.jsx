import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";
import Dashboard from "../components/Dashboard";
import CategoryFilter from "../components/CategoryFilter";
import { addTransaction as apiAddTransaction, updateTransaction as apiUpdateTransaction, deleteTransaction as apiDeleteTransaction } from "../api";

export default function Home({ transactions, setTransactions }) {

  // Add transaction
  const handleAddTransaction = async (transaction) => {
    try {
      const { data } = await apiAddTransaction(transaction);
      setTransactions([data, ...transactions]); // prepend new transaction
    } catch (err) {
      console.error(err);
    }
  };

  // Delete transaction
  const handleDeleteTransaction = async (id) => {
    try {
      await apiDeleteTransaction(id);
      setTransactions(transactions.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Update transaction
  const handleUpdateTransaction = async (id, updatedData) => {
    try {
      const { data } = await apiUpdateTransaction(id, updatedData); // get updated transaction from backend
      setTransactions(transactions.map(t => (t._id === id ? data : t))); // replace old transaction with updated one
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>Personal Finance Tracker</h1>
      <AddTransaction onAdd={handleAddTransaction} />
      <CategoryFilter transactions={transactions} />
      <TransactionList 
        transactions={transactions} 
        onDelete={handleDeleteTransaction} 
        onUpdate={handleUpdateTransaction} 
      />
      <Dashboard transactions={transactions} />
    </div>
  );
}
