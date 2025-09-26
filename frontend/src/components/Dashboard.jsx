import { Pie, Bar } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function Dashboard({ transactions }) {
  const income = transactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);

  // Bar chart data: monthly expenses
  const monthlyData = Array(12).fill(0);
  transactions.forEach(t => {
    if (t.type === "expense") {
      const month = new Date(t.date).getMonth();
      monthlyData[month] += t.amount;
    }
  });

  const pieData = {
    labels: ["Income", "Expense"],
    datasets: [{ data: [income, expense], backgroundColor: ["#4caf50", "#f44336"] }]
  };

  const barData = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    datasets: [{ label: "Expenses", data: monthlyData, backgroundColor: "#f44336" }]
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <Pie data={pieData} />
      <h3>Monthly Expenses</h3>
      <Bar data={barData} />
    </div>
  );
}
