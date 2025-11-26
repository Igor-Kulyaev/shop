"use client";

import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartsExamplePage() {
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
      {
        label: "UV",
        data: [400, 300, 200, 278, 189],
        borderColor: "#8884d8",
        backgroundColor: "#8884d8",
        fill: false,
        tension: 0.4,
      },
      {
        label: "PV",
        data: [240, 139, 980, 390, 480],
        borderColor: "#82ca9d",
        backgroundColor: "#82ca9d",
        fill: false,
        tension: 0.4,
      },
    ],
  };

  const barData = {
    labels: ["Page A", "Page B", "Page C"],
    datasets: [
      {
        label: "UV",
        data: [400, 300, 200],
        backgroundColor: "#8884d8",
      },
      {
        label: "PV",
        data: [240, 139, 980],
        backgroundColor: "#82ca9d",
      },
    ],
  };

  const pieData = {
    labels: ["Group A", "Group B", "Group C", "Group D"],
    datasets: [
      {
        data: [400, 300, 300, 200],
        backgroundColor: ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"],
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#fff",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#fff",
        },
      },
      y: {
        ticks: {
          color: "#fff",
        },
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#1E1E1E] text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Chart.js Examples</h1>

      {/* Line Chart */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Line Chart</h2>
        <div className="bg-[#2B2B2B] p-4 rounded-md">
          <Line data={lineData} options={options} />
        </div>
      </section>

      {/* Bar Chart */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Bar Chart</h2>
        <div className="bg-[#2B2B2B] p-4 rounded-md">
          <Bar data={barData} options={options} />
        </div>
      </section>

      {/* Pie Chart */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Pie Chart</h2>
        <div className="bg-[#2B2B2B] p-4 rounded-md w-[400px]">
          <Pie data={pieData} />
        </div>
      </section>
    </div>
  );
}