import { useState } from "react";

export default function TransactionList({ transactions, onDelete, onUpdate }) {
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editType, setEditType] = useState("");

  const startEdit = (t) => {
    setEditId(t._id);
    setEditTitle(t.title);
    setEditAmount(t.amount);
    setEditCategory(t.category);
    setEditType(t.type);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editCategory.trim() || Number(editAmount) <= 0) {
      alert("Enter valid data");
      return;
    }
    await onUpdate(editId, { title: editTitle, amount: Number(editAmount), category: editCategory, type: editType });
    setEditId(null);
  };

  return (
    <ul>
      {transactions.map(t => (
        <li key={t._id} className={t.type}>
          {editId === t._id ? (
            <form onSubmit={handleUpdate} className="edit-form">
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required />
              <input value={editAmount} type="number" onChange={(e) => setEditAmount(e.target.value)} required />
              <input value={editCategory} onChange={(e) => setEditCategory(e.target.value)} required />
              <select value={editType} onChange={(e) => setEditType(e.target.value)}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <button type="submit">Save</button>
              <button type="button" onClick={() => setEditId(null)}>Cancel</button>
            </form>
          ) : (
            <>
              <span>{t.title} - ₹{t.amount} ({t.type})</span>
              <div>
                <button onClick={() => startEdit(t)}>Edit</button>
                <button onClick={() => onDelete(t._id)}>Delete</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
