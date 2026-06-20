import ColdChainChart from "@/component/chart/ColdChainChart";
import DemandForecastChart from "@/component/chart/DemandForecastChart";
import ExpiryRiskChart from "@/component/chart/ExpiryRiskChart";
import InventoryTrendChart from "@/component/chart/InventoryTrendChart";
import ShipmentStatusChart from "@/component/chart/ShipmentStatusChart";
import {
  FiDownload,
  FiFilter,
  FiPackage,
  FiAlertTriangle,
  FiCalendar,
  FiThermometer,
  FiShield,
  FiTrendingUp,
  FiTruck,
  FiActivity,
} from "react-icons/fi";

export default function Dashboard() {
  const statsData = [
    {
      title: "Total Stock",
      value: "32,547",
      suffix: "units",
      change: "+2.4%",
      trend: "up",
      description: "vs last week",
      icon: FiPackage,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Low Stock",
      value: "12",
      suffix: "SKUs",
      change: "-8.1%",
      trend: "down",
      description: "vs last week",
      icon: FiAlertTriangle,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
    {
      title: "Expiring Batches",
      value: "21",
      suffix: "≤90d",
      change: "+3.2%",
      trend: "up",
      description: "vs last week",
      icon: FiCalendar,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      title: "Cold Chain Alerts",
      value: "3",
      suffix: "active",
      change: "-12.5%",
      trend: "down",
      description: "vs last week",
      icon: FiThermometer,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      title: "Compliance",
      value: "99.0%",
      suffix: "",
      change: "+0.4%",
      trend: "up",
      description: "vs last week",
      icon: FiShield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Predicted Shortages",
      value: "4",
      suffix: "next 14d",
      change: "+1%",
      trend: "up",
      description: "vs last week",
      icon: FiTrendingUp,
      iconBg: "bg-sky-100",
      iconColor: "text-sky-600",
    },
    {
      title: "Incoming Shipments",
      value: "9",
      suffix: "",
      change: "+6.7%",
      trend: "up",
      description: "vs last week",
      icon: FiTruck,
      iconBg: "bg-cyan-100",
      iconColor: "text-cyan-600",
    },
    {
      title: "Distribution",
      value: "96.8%",
      suffix: "on-time",
      change: "+0.9%",
      trend: "up",
      description: "vs last week",
      icon: FiActivity,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
  ];

  const shipments = [
    {
      id: "SHP-10241",
      from: "Kalbe Farma DC, Cikarang",
      to: "RS Cipto Mangunkusumo, Jakarta",
      carrier: "ColdLogistics",
      temperature: "4.6°C",
      status: "In Transit",
    },
    {
      id: "SHP-10240",
      from: "Pfizer Hub, Singapore",
      to: "Hospital Pharmacy, Jakarta",
      carrier: "DHL Medical",
      temperature: "-69.2°C",
      status: "Delivered",
    },
    {
      id: "SHP-10239",
      from: "Sanbe Farma DC, Bandung",
      to: "Apotek Sehat, Bandung",
      carrier: "Local Express",
      temperature: "23.1°C",
      status: "Delayed",
    },
    {
      id: "SHP-10238",
      from: "Dexa Medica, Tangerang",
      to: "RSUD Bekasi",
      carrier: "MediFreight",
      temperature: "5.1°C",
      status: "Packed",
    },
    {
      id: "SHP-10237",
      from: "Novartis EU",
      to: "Distribution Center, Surabaya",
      carrier: "FedEx",
      temperature: "6.4°C",
      status: "Created",
    },
  ];

  const aiInsights = [
    {
      type: "Shortage",
      product: "Paracetamol 500mg",
      confidence: 92,
      description:
        "Stock may run out in 14 days based on current demand trajectory.",
    },
    {
      type: "Demand",
      product: "Amoxicillin 250mg",
      confidence: 87,
      description:
        "Demand expected to rise 32% next week (flu season pattern).",
    },
    {
      type: "Expiry",
      product: "Salbutamol Inhaler",
      confidence: 94,
      description: "Batch B-2023-5510 has 91% expiry-risk before sell-through.",
    },
    {
      type: "Anomaly",
      product: "Reefer Truck #14",
      confidence: 81,
      description:
        "Anomalous temperature pattern — likely compressor degradation.",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-200";

      case "In Transit":
        return "bg-blue-100 text-blue-700 border-blue-200";

      case "Delayed":
        return "bg-orange-100 text-orange-700 border-orange-200";

      case "Packed":
        return "bg-cyan-100 text-cyan-700 border-cyan-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getInsightStyle = (type: string) => {
    switch (type) {
      case "Shortage":
        return "bg-orange-50 text-orange-700 border-orange-200";

      case "Demand":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "Expiry":
        return "bg-red-50 text-red-700 border-red-200";

      case "Anomaly":
        return "bg-purple-50 text-purple-700 border-purple-200";

      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  return (
    <>
      {/* filter */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Operations overview</p>
          <p className="text-slate-500">
            Real-time pharmaceutical suply and chain across all facilities
          </p>
        </div>

        <div className="flex justify-between flex-2">
          <div>
            <select
              name=""
              id=""
              className=" shadow shadow-slate-300 rounded-lg px-4 py-3"
            >
              <option value="24">Last 24h</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
            </select>
          </div>
          <div>
            <select
              name=""
              id=""
              className="shadow shadow-slate-300 rounded-lg px-4 py-3"
            >
              <option value="">All branches</option>
              <option value="">RS fatmawati</option>
              <option value="">RS Buah Hati</option>
              <option value="">RS Hermina</option>
            </select>
          </div>
          <div>
            <button className="shadow shadow-slate-300 hover:bg-slate-100 rounded-xl p-3">
              <FiFilter />
            </button>
          </div>
          <div>
            <button className=" flex items-center text-white font-medium gap-2 shadow shadow-slate-300 bg-blue-700 hover:bg-blue-500 rounded-xl py-2 px-4">
              <FiDownload />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
      {/* card section */}
      <div className="grid grid-cols-4 gap-4 mt-5 mr-5">
        {statsData.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl shadow shadow-slate-500 bg-white p-5"
            >
              <div className="flex justify-between items-start">
                <h3 className="text-sm uppercase tracking-wider text-slate-500">
                  {item.title}
                </h3>

                <div
                  className={`p-2 rounded-lg ${item.iconBg} ${item.iconColor}`}
                >
                  <Icon size={18} />
                </div>
              </div>

              <div className="mt-5">
                <h2 className="text-4xl font-bold">
                  {item.value}
                  <span className="ml-2 text-base font-normal text-slate-500">
                    {item.suffix}
                  </span>
                </h2>

                <p
                  className={`mt-2 text-sm ${
                    item.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {item.change} {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {/* stats section */}
      <div className="grid grid-cols-3 gap-4 mt-5 mr-5">
        <div className="col-span-2 bg-white rounded-xl shadow shadow-slate-300 px-4 py-2">
          <p className="text-2xl font-medium">Inventory trend</p>
          <p className="text-slate-500">
            total units in stock vs reorder threshold
          </p>
          <div className="ring-1 ring-slate-300 rounded-lg p-2 h-80  mt-5">
            <InventoryTrendChart />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow shadow-slate-300 px-4 py-2">
          <p className="text-2xl font-medium">Expiry risk</p>
          <p className="text-slate-500">Batches by time-to-expiry</p>
          <div className="ring-1 ring-slate-300 rounded-xl h-80 text-center content-center text-2xl font-medium mt-5">
            <ExpiryRiskChart />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mt-5 mr-5">
        <div className="bg-white rounded-xl shadow shadow-slate-300 px-4 py-2">
          <p className="text-xl font-medium">Cold chain temperature (24h)</p>
          <p className="text-slate-500">Anomaly at 18:00 in Reveer #14</p>
          <div className="ring-1 ring-slate-300 rounded-xl h-80 text-center content-center text-2xl font-medium mt-5">
            <ColdChainChart />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow shadow-slate-300 px-4 py-2">
          <p className="text-2xl font-medium">Demand forecast</p>
          <p className="text-slate-500">Actual vs AI projection (12weeks)</p>
          <div className="ring-1 ring-slate-300 rounded-xl h-80 text-center content-center text-2xl font-medium mt-5">
            <DemandForecastChart />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow shadow-slate-300 px-4 py-2">
          <p className="text-2xl font-medium">Shipment status</p>
          <p className="text-slate-500">Last 30 days</p>
          <div className="ring-1 ring-slate-300 rounded-xl h-80 text-center content-center text-2xl font-medium mt-5">
            <ShipmentStatusChart />
          </div>
        </div>
      </div>

      {/* quick view */}
      <div className="grid grid-cols-3 my-5 gap-4 mr-5">
        <div className="col-span-2 shadow shadow-slate-500 rounded-xl py-2">
          <div className="flex justify-between items-center px-5">
            <div className="flex flex-col">
              <p className="text-2xl font-medium">Active shipments</p>
              <p className="text-slate-500">
                Live tracking across and air freight
              </p>
            </div>
            <div className="">
              <button className=" px-4 py-2  shadow shadow-slate-500 rounded-xl hover:bg-slate-100">
                View all
              </button>
            </div>
          </div>
          {/* table */}

          <div className="overflow-hidden   bg-white  mt-5">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                    ID
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                    Route
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                    Carrier
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                    Avg °C
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {shipments.map((shipment) => (
                  <tr
                    key={shipment.id}
                    className="border-b text-sm border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-2 py-5 font-medium text-slate-800">
                      {shipment.id}
                    </td>

                    <td className="px-6 py-5 max-w-75">
                      <div className="text-slate-500">{shipment.from}</div>

                      <div className="font-medium text-slate-800 truncate">
                        → {shipment.to}
                      </div>
                    </td>

                    <td className="px-6 py-5 text-slate-700">
                      {shipment.carrier}
                    </td>

                    <td className="px-6 py-5 font-medium text-slate-800">
                      {shipment.temperature}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`rounded-full border px-3 py-1 text-sm font-medium ${getStatusStyle(
                          shipment.status,
                        )}`}
                      >
                        {shipment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="shadow shadow-slate-500 rounded-xl py-2">
          <div className="flex flex-col px-2">
            <p className="text-2xl font-medium">AI insights</p>
            <p className="text-slate-500">Top shortage & expiry prediction</p>
          </div>
          <div className="flex flex-col my-5">
            <div className="space-y-4 px-2">
              {aiInsights.map((item) => (
                <div
                  key={item.product}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-medium ${getInsightStyle(
                        item.type,
                      )}`}
                    >
                      {item.type}
                    </span>

                    <span className="text-xs text-slate-500">
                      {item.confidence}% conf.
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-slate-800">
                    {item.product}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
