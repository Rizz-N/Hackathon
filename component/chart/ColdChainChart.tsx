"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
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
  Tooltip,
  Legend,
);
// DATA SETS
const coldChainTemperature = [
  {
    time: "00:00",
    coldRoom: 4,
    freezer: -66.5,
  },
  {
    time: "02:00",
    coldRoom: 4.5,
    freezer: -67,
  },
  {
    time: "04:00",
    coldRoom: 5,
    freezer: -67.5,
  },
  {
    time: "06:00",
    coldRoom: 5,
    freezer: -68.5,
  },
  {
    time: "08:00",
    coldRoom: 4.5,
    freezer: -69.5,
  },
  {
    time: "10:00",
    coldRoom: 4,
    freezer: -70.5,
  },
  {
    time: "12:00",
    coldRoom: 3.5,
    freezer: -71,
  },
  {
    time: "14:00",
    coldRoom: 3,
    freezer: -71,
  },
  {
    time: "16:00",
    coldRoom: 3.2,
    freezer: -70,
  },
  {
    time: "18:00",
    coldRoom: 4,
    freezer: -69,
  },
  {
    time: "19:00",
    coldRoom: 10,
    freezer: -68.5,
  },
  {
    time: "20:00",
    coldRoom: 4.5,
    freezer: -68,
  },
  {
    time: "22:00",
    coldRoom: 4.8,
    freezer: -67,
  },
  {
    time: "23:00",
    coldRoom: 5,
    freezer: -66.5,
  },
];

const data = {
  labels: coldChainTemperature.map((item) => item.time),

  datasets: [
    {
      label: "Cold room (°C)",
      data: coldChainTemperature.map((item) => item.coldRoom),
      borderColor: "#0ea5e9",
      backgroundColor: "#0ea5e9",
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 6,
    },

    {
      label: "Freezer (°C)",
      data: coldChainTemperature.map((item) => item.freezer),
      borderColor: "#7c3aed",
      backgroundColor: "#7c3aed",
      tension: 0.4,
      pointRadius: 2,
      pointHoverRadius: 6,
    },
  ],
};

const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,

  interaction: {
    mode: "index",
    intersect: false,
  },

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
      min: -75,
      max: 25,

      ticks: {
        stepSize: 25,
      },

      grid: {
        color: "#e2e8f0",
      },
    },
  },
};

export default function ColdChainChart() {
  return <Line data={data} options={options} />;
}
