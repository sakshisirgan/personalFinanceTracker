export default function CategoryFilter({ transactions }) {
  const categories = [...new Set(transactions.map(t => t.category))];

  return (
    <div>
      <h3>Categories</h3>
      {categories.map(cat => (
        <span key={cat}>{cat}</span>
      ))}
    </div>
  );
}
