import { PiStarFour } from "react-icons/pi";
import { FiAlertTriangle, FiShoppingCart, FiTrendingUp } from "react-icons/fi";

export default function AiInsight() {
  const aiInsights = [
    {
      id: 1,
      title: "Paracetamol 500mg",
      category: "Shortage prediction",
      description:
        "Stock may run out in 14 days based on current demand trajectory.",
      confidence: 92,
      action: "Order 18,000 units from Kimia Farma",
      icon: FiAlertTriangle,
      iconBg: "bg-red-100",
      iconColor: "text-red-500",
      buttonLabel: "Apply",
    },
    {
      id: 2,
      title: "Amoxicillin 250mg",
      category: "Demand prediction",
      description:
        "Demand expected to rise 32% next week (flu season pattern).",
      confidence: 87,
      action: "Increase reorder threshold to 2,200",
      icon: FiTrendingUp,
      iconBg: "bg-sky-100",
      iconColor: "text-sky-500",
      buttonLabel: "Apply",
    },
    {
      id: 3,
      title: "Insulin Glargine",
      category: "Demand prediction",
      description:
        "Demand expected to increase by 18% due to seasonal refill patterns.",
      confidence: 84,
      action: "Increase stock allocation by 1,500 units",
      icon: FiTrendingUp,
      iconBg: "bg-sky-100",
      iconColor: "text-sky-500",
      buttonLabel: "Apply",
    },
    {
      id: 4,
      title: "Salbutamol Inhaler",
      category: "Expiry prediction",
      description:
        "Batch B-2023-5510 has a high probability of expiring before sell-through.",
      confidence: 94,
      action: "Apply FEFO routing and discount campaign",
      icon: FiAlertTriangle,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-500",
      buttonLabel: "Apply",
    },
    {
      id: 5,
      title: "Insuline Glargine",
      category: "Reorder prediction",
      description:
        "Reorder 250 vials - projected 12-day cover at current rate.",
      confidence: 70,
      action: "Issue PO to Novo Nordisk",
      icon: FiShoppingCart,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-500",
      buttonLabel: "Apply",
    },
  ];
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Ai Insights</p>
          <p className="text-slate-500">
            Shortage prediction, demand forecasting, expiry risk, and anomaly
            detection — with confidence scores and explainability.
          </p>
        </div>

        <div>
          <button className=" flex items-center font-medium gap-2 text-white bg-blue-600 hover:bg-blue-700 rounded-xl py-2 px-4">
            <PiStarFour />
            <span>Run new analysis</span>
          </button>
        </div>
      </div>
      {/* card component */}
      <div className="grid grid-cols-2 gap-4 my-5 mr-5">
        {aiInsights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBg}`}
                  >
                    <Icon className={item.iconColor} size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl">{item.title}</h3>

                    <p className="text-slate-500">{item.category}</p>
                  </div>
                </div>

                <span className="text-sm text-slate-500">
                  {item.confidence}%
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm text-slate-800">{item.description}</p>

              {/* Confidence */}
              <div className="mt-5">
                <div className="mb-2 flex justify-between text-sm text-slate-600">
                  <span>Confidence</span>
                  <span>{item.confidence}%</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-blue-600"
                    style={{
                      width: `${item.confidence}%`,
                    }}
                  />
                </div>
              </div>

              {/* Suggested Action */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2">
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Suggested Action
                </p>

                <p className="mt-2 text-sm">{item.action}</p>
              </div>

              {/* Buttons */}
              <div className="mt-4 flex gap-3">
                <button className="flex-1 rounded-xl bg-blue-600 py-2 font-medium text-white hover:bg-blue-700">
                  {item.buttonLabel}
                </button>

                <button className="rounded-xl border border-slate-300 px-5 py-2 hover:bg-slate-50">
                  Dismiss
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
