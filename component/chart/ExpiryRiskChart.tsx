"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// DATA SET
const expiryRiskData = [
  {
    bucket: "0–30 days",
    count: 8,
    color: "#ef4444",
  },
  {
    bucket: "31–60 days",
    count: 12,
    color: "#f59e0b",
  },
  {
    bucket: "61–90 days",
    count: 28,
    color: "#0284c7",
  },
  {
    bucket: "90+ days",
    count: 410,
    color: "#16a34a",
  },
];

const data = {
  labels: expiryRiskData.map((item) => item.bucket),

  datasets: [
    {
      data: expiryRiskData.map((item) => item.count),

      backgroundColor: expiryRiskData.map((item) => item.color),

      borderRadius: 0,
      borderSkipped: false,
    },
  ],
};

const options: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,

  indexAxis: "y",

  plugins: {
    legend: {
      display: false,
    },
  },

  scales: {
    x: {
      beginAtZero: true,

      grid: {
        color: "#cbd5e1",
      },

      ticks: {
        stepSize: 150,
      },
    },

    y: {
      grid: {
        display: false,
      },
    },
  },
};

export default function ExpiryRiskChart() {
  return <Bar data={data} options={options} />;
}
