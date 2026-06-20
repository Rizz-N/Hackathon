"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

// DATA SET
const shipmentStatusData = [
  {
    label: "Delivered",
    value: 72,
    color: "#22c55e",
  },
  {
    label: "In Transit",
    value: 18,
    color: "#0ea5e9",
  },
  {
    label: "Delayed",
    value: 6,
    color: "#f59e0b",
  },
  {
    label: "Rejected",
    value: 2,
    color: "#ef4444",
  },
];

const data = {
  labels: shipmentStatusData.map((item) => item.label),

  datasets: [
    {
      data: shipmentStatusData.map((item) => item.value),

      backgroundColor: shipmentStatusData.map((item) => item.color),

      borderColor: "#ffffff",
      borderWidth: 3,
    },
  ],
};

const options: ChartOptions<"doughnut"> = {
  responsive: true,
  maintainAspectRatio: false,

  cutout: "65%",

  plugins: {
    legend: {
      position: "bottom",
      labels: {
        usePointStyle: true,
        pointStyle: "circle",
      },
    },

    tooltip: {
      callbacks: {
        label: (context) => {
          return `${context.label}: ${context.parsed}%`;
        },
      },
    },
  },
};

export default function ShipmentStatusChart() {
  return <Doughnut data={data} options={options} />;
}
