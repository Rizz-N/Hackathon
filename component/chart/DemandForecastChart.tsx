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
const demandForecast = [
  {
    week: "W1",
    actual: 4200,
    forecast: 4200,
  },
  {
    week: "W2",
    actual: 4600,
    forecast: null,
  },
  {
    week: "W3",
    actual: 4700,
    forecast: null,
  },
  {
    week: "W4",
    actual: 4500,
    forecast: null,
  },
  {
    week: "W5",
    actual: 4200,
    forecast: null,
  },
  {
    week: "W6",
    actual: 4200,
    forecast: null,
  },
  {
    week: "W7",
    actual: 4600,
    forecast: null,
  },
  {
    week: "W8",
    actual: null,
    forecast: 4600,
  },
  {
    week: "W9",
    actual: null,
    forecast: 5400,
  },
  {
    week: "W10",
    actual: null,
    forecast: 5500,
  },
  {
    week: "W11",
    actual: null,
    forecast: 5200,
  },
  {
    week: "W12",
    actual: null,
    forecast: 5000,
  },
];

const data = {
  labels: demandForecast.map((item) => item.week),

  datasets: [
    {
      label: "Actual",

      data: demandForecast.map((item) => item.actual),

      borderColor: "#2563eb",
      backgroundColor: "#2563eb",

      pointRadius: 4,
      pointHoverRadius: 7,

      tension: 0.4,
      borderWidth: 2,
    },

    {
      label: "Forecast",

      data: demandForecast.map((item) => item.forecast),

      borderColor: "#16a34a",
      backgroundColor: "#16a34a",

      borderDash: [6, 6],

      pointRadius: 0,

      tension: 0.4,
      borderWidth: 2,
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
      callbacks: {
        label: (context) => {
          return `${context.dataset.label}: ${context.parsed.y}`;
        },
      },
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
      max: 6000,

      ticks: {
        stepSize: 1500,
      },

      grid: {
        color: "#e2e8f0",
      },
    },
  },
};

export default function DemandForecastChart() {
  return <Line data={data} options={options} />;
}
