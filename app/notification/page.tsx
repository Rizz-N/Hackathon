"use client";
import { FaWhatsapp } from "react-icons/fa";
import { FiFilter, FiBell } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { useState } from "react";

export default function Notif() {
  const [filter, setFilter] = useState("All");

  const notifications = [
    {
      id: 1,
      level: "Critical",
      category: "Cold Chain",
      time: "2 min ago",
      title: "Reefer Truck #14 above threshold",
      description:
        "Temperature reached 11.8°C — exceeded 2–8°C window for 6 minutes.",
    },
    {
      id: 2,
      level: "Warning",
      category: "Stock",
      time: "12 min ago",
      title: "Amoxicillin 250mg below reorder point",
      description:
        "Stock at 820 units, reorder threshold 1,500. Suggested PO qty: 3,000.",
    },
    {
      id: 3,
      level: "Warning",
      category: "Expiry",
      time: "38 min ago",
      title: "Batch B-2023-5510 expires in 16 days",
      description: "Salbutamol Inhaler — apply FEFO routing or discount sale.",
    },
    {
      id: 4,
      level: "Info",
      category: "Shipment",
      time: "1 hour ago",
      title: "Shipment SHP-10240 delivered",
      description:
        "DHL Medical successfully delivered vaccines to Hospital Pharmacy Jakarta.",
    },
    {
      id: 5,
      level: "Critical",
      category: "Compliance",
      time: "2 hours ago",
      title: "Cold chain audit score below target",
      description: "Week 24 compliance score dropped below 95% threshold.",
    },
    {
      id: 6,
      level: "Info",
      category: "Inventory",
      time: "3 hours ago",
      title: "New stock received",
      description: "4,500 units of Paracetamol 500mg added to Warehouse A.",
    },
    {
      id: 7,
      level: "Warning",
      category: "Cold Chain",
      time: "5 hours ago",
      title: "Cold Room C temperature fluctuation",
      description: "Temperature briefly exceeded 8°C for 3 minutes.",
    },
    {
      id: 8,
      level: "Info",
      category: "Recall",
      time: "Yesterday",
      title: "Recall report generated",
      description: "Recall report for Ranitidine 150mg has been exported.",
    },
  ];

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((item) => item.level === filter);

  const getBadgeStyle = (level: string) => {
    switch (level) {
      case "Critical":
        return "bg-red-100 text-red-700 border-red-300";

      case "Warning":
        return "bg-amber-100 text-amber-700 border-amber-300";

      default:
        return "bg-blue-100 text-blue-700 border-blue-300";
    }
  };
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center gap-4">
        <div className="flex-2">
          <p className="text-2xl font-medium">Notification center</p>
          <p className="text-slate-500">
            Stock, expiry, cold chain, compliance, and shipment alerts across
            in-app, email, and WhatsApp.
          </p>
        </div>
        <div className="flex-2 flex justify-end gap-4">
          <div>
            <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
              <MdOutlineEmail />
              <span>Email</span>
            </button>
          </div>
          <div>
            <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
              <FaWhatsapp />
              <span>WhatsApp</span>
            </button>
          </div>
          <div>
            <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
              <FiFilter />
              <span>Rules</span>
            </button>
          </div>
        </div>
      </div>
      {/* filter */}
      <div className="flex gap-2 rounded-xl bg-slate-100 p-1 w-fit mt-5">
        {["All", "Critical", "Warning", "Info"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              filter === item
                ? "bg-white shadow text-slate-900"
                : "text-slate-600"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      {/* notif list */}
      <div className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-white mr-5">
        {filteredNotifications.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between border-b border-slate-200 p-5"
          >
            <div className="flex gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                <FiBell className="text-slate-500" />
              </div>

              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-lg border px-3 py-1 text-sm ${getBadgeStyle(
                      item.level,
                    )}`}
                  >
                    {item.level}
                  </span>

                  <span className="text-sm text-slate-500">
                    {item.category}
                  </span>

                  <span className="text-sm text-slate-400">• {item.time}</span>
                </div>

                <h3 className="mt-2 text-xl font-medium text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-1 text-slate-600">{item.description}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <button className="font-medium hover:text-blue-600">View</button>

              <button className="font-medium hover:text-red-600">
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
