"use client";
import { FiDownload, FiFilter, FiPlus, FiSearch } from "react-icons/fi";
import { LuScanLine } from "react-icons/lu";
import { useState } from "react";

export default function Inventory() {
  const [currentPage, setCurrentPage] = useState(1);

  const inventoryData = [
    {
      sku: "PCM-500-A21",
      medicine: "Paracetamol 500mg",
      manufacturer: "Kimia Farma",
      category: "Analgesic",
      batch: "B-2024-1182",
      expiry: "2026-04-18",
      stock: 12450,
      reorder: 5000,
      price: 0.04,
      storage: "Room Temp",
      status: "In Stock",
    },
    {
      sku: "AMX-250-K09",
      medicine: "Amoxicillin 250mg",
      manufacturer: "Kalbe Farma",
      category: "Antibiotic",
      batch: "B-2024-2210",
      expiry: "2025-12-30",
      stock: 820,
      reorder: 1500,
      price: 0.12,
      storage: "Room Temp",
      status: "Low Stock",
    },
    {
      sku: "INS-100-N04",
      medicine: "Insulin Glargine",
      manufacturer: "Novo Nordisk",
      category: "Diabetes",
      batch: "B-2024-0921",
      expiry: "2025-08-12",
      stock: 340,
      reorder: 200,
      price: 18.5,
      storage: "2–8°C",
      status: "In Stock",
    },
    {
      sku: "MET-850-S12",
      medicine: "Metformin 850mg",
      manufacturer: "Sanbe Farma",
      category: "Diabetes",
      batch: "B-2023-7741",
      expiry: "2025-07-01",
      stock: 4200,
      reorder: 1500,
      price: 0.06,
      storage: "Room Temp",
      status: "In Stock",
    },
    {
      sku: "AZM-500-D15",
      medicine: "Azithromycin 500mg",
      manufacturer: "Dexa Medica",
      category: "Antibiotic",
      batch: "B-2024-3155",
      expiry: "2025-10-14",
      stock: 650,
      reorder: 1200,
      price: 0.22,
      storage: "Room Temp",
      status: "Low Stock",
    },
    {
      sku: "VAX-C19-P20",
      medicine: "COVID-19 Vaccine",
      manufacturer: "Pfizer",
      category: "Vaccine",
      batch: "B-2024-8891",
      expiry: "2025-11-22",
      stock: 3800,
      reorder: 1000,
      price: 12.75,
      storage: "-70°C",
      status: "In Stock",
    },
    {
      sku: "SAL-100-G31",
      medicine: "Salbutamol Inhaler",
      manufacturer: "GlaxoSmithKline",
      category: "Respiratory",
      batch: "B-2024-5401",
      expiry: "2025-06-15",
      stock: 110,
      reorder: 300,
      price: 4.5,
      storage: "Room Temp",
      status: "Critical",
    },
    {
      sku: "CET-010-K25",
      medicine: "Cetirizine 10mg",
      manufacturer: "Kalbe Farma",
      category: "Antihistamine",
      batch: "B-2024-3308",
      expiry: "2026-01-28",
      stock: 5200,
      reorder: 1000,
      price: 0.03,
      storage: "Room Temp",
      status: "In Stock",
    },
    {
      sku: "LOS-050-S18",
      medicine: "Losartan 50mg",
      manufacturer: "Sanofi",
      category: "Cardiovascular",
      batch: "B-2024-1920",
      expiry: "2025-09-03",
      stock: 1700,
      reorder: 800,
      price: 0.15,
      storage: "Room Temp",
      status: "In Stock",
    },
    {
      sku: "OMZ-020-K11",
      medicine: "Omeprazole 20mg",
      manufacturer: "Kalbe Farma",
      category: "Gastrointestinal",
      batch: "B-2024-2710",
      expiry: "2025-05-30",
      stock: 95,
      reorder: 400,
      price: 0.08,
      storage: "Room Temp",
      status: "Critical",
    },
    {
      sku: "CEF-500-N22",
      medicine: "Cefixime 500mg",
      manufacturer: "Novartis",
      category: "Antibiotic",
      batch: "B-2024-4472",
      expiry: "2026-02-17",
      stock: 2100,
      reorder: 1000,
      price: 0.35,
      storage: "Room Temp",
      status: "In Stock",
    },
    {
      sku: "HEP-B-V09",
      medicine: "Hepatitis B Vaccine",
      manufacturer: "Bio Farma",
      category: "Vaccine",
      batch: "B-2024-9050",
      expiry: "2025-08-25",
      stock: 450,
      reorder: 600,
      price: 8.2,
      storage: "2–8°C",
      status: "Low Stock",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-green-100 text-green-700 border-green-200";

      case "Critical":
        return "bg-yellow-100 text-yellow-700 border-blue-200";

      case "Low Stock":
        return "bg-red-100 text-red-700 border-orange-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };
  const ITEMS_PER_PAGE = 5;

  const totalPages = Math.ceil(inventoryData.length / ITEMS_PER_PAGE);

  const paginatedData = inventoryData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Inventory</p>
          <p className="text-slate-500">
            Search, filter, and manage every medicine and batch across
            facilities.
          </p>
        </div>

        <div className="flex justify-between gap-4">
          <div>
            <button className="shadow flex items-center gap-2 font-medium shadow-slate-300 hover:bg-slate-100 rounded-xl px-2 py-2">
              <LuScanLine />
              <span>Scan</span>
            </button>
          </div>
          <div>
            <button className=" flex items-center  font-medium gap-2 shadow shadow-slate-300 bg-white hover:bg-slate-100 rounded-xl py-2 px-4">
              <FiDownload />
              <span>Export</span>
            </button>
          </div>
          <div>
            <button className=" flex items-center text-white font-medium gap-2 shadow shadow-slate-300 bg-blue-700 hover:bg-blue-500 rounded-xl py-2 px-4">
              <FiPlus />
              <span>Add medicine</span>
            </button>
          </div>
        </div>
      </div>
      {/* bar */}
      <div className="p-3 shadow shadow-slate-500 rounded-2xl mr-5 mt-5 ">
        <div className="flex gap-3  items-center">
          {/* search bar */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search by name, SKU, batch ..."
              className="w-full rounded-lg py-3 pl-14 shadow shadow-slate-300 focus:ring-2 focus:ring-blue-300 focus:outline-none"
            />

            <div className="absolute left-0 top-0 flex h-full items-center border-r border-slate-300 px-3">
              <FiSearch size={20} className="text-slate-500" />
            </div>
          </div>
          <select
            name=""
            id=""
            className="shadow shadow-slate-300 rounded-lg px-4 py-3"
          >
            <option value="">All categories</option>
            <option value="">RS fatmawati</option>
            <option value="">RS Buah Hati</option>
            <option value="">RS Hermina</option>
          </select>

          <select
            name=""
            id=""
            className="shadow shadow-slate-300 rounded-lg px-4 py-3"
          >
            <option value="">All statuses</option>
            <option value="">RS fatmawati</option>
            <option value="">RS Buah Hati</option>
            <option value="">RS Hermina</option>
          </select>
          <div>
            <button className="shadow shadow-slate-300 hover:bg-slate-100 rounded-xl p-3">
              <FiFilter />
            </button>
          </div>
        </div>
      </div>
      {/* table */}
      <div className="overflow-hidden bg-white  my-5 mr-5 shadow shadow-slate-500 rounded-2xl">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                SKU
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Medicine
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Category
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Batch
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Expiry
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Reorder
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Price
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Storage
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((shipment, index) => (
              <tr
                key={index}
                className="border-b text-sm border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.sku}
                </td>

                <td className="px-2 py-5 max-w-75 flex flex-col">
                  <div className="text-slate-500">{shipment.medicine}</div>

                  <div className="font-medium text-slate-800 truncate">
                    {shipment.manufacturer}
                  </div>
                </td>

                <td className="px-2 py-5 text-slate-700">
                  {shipment.category}
                </td>

                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.batch}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.expiry}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.stock}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.reorder}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.price}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.storage}
                </td>

                <td className="px-2 py-5">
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

        <div className="flex items-center justify-between mt-6 mx-5 mb-2">
          <p className="text-sm text-slate-500">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(currentPage * ITEMS_PER_PAGE, inventoryData.length)} of{" "}
            {inventoryData.length} medicine
          </p>

          <div className="flex gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-lg ${
                  currentPage === i + 1 ? "bg-emerald-500 text-white" : "border"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-4 py-2 border rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
