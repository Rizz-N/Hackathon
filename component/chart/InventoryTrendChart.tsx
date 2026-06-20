"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);
// DATA SETS
const inventoryTrend = [
  { day: "D1", stock: 28000 },
  { day: "D2", stock: 29000 },
  { day: "D3", stock: 30000 },
  { day: "D4", stock: 30500 },
  { day: "D5", stock: 30500 },
  { day: "D6", stock: 30000 },
  { day: "D7", stock: 29200 },
  { day: "D8", stock: 28400 },
  { day: "D9", stock: 27600 },
  { day: "D10", stock: 27200 },
  { day: "D11", stock: 27300 },
  { day: "D12", stock: 27900 },
  { day: "D13", stock: 28900 },
  { day: "D14", stock: 30300 },
];

const inventoryTrendData = {
  labels: inventoryTrend.map((item) => item.day),
  datasets: [
    {
      label: "stock",
      data: inventoryTrend.map((item) => item.stock),
      borderColor: "#0d6efd",
      backgroundColor: "rgba(13, 110, 253, 0.15)",
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 8,
      pointHitRadius: 20,
      borderWidth: 2,
    },
  ],
};

const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },

  scales: {
    x: {
      grid: {
        display: false,
      },
    },

    y: {
      min: 0,
      max: 32000,

      ticks: {
        stepSize: 8000,
      },
    },
  },
};

export default function InventoryTrendChart() {
  return <Line data={inventoryTrendData} options={options} />;
}
