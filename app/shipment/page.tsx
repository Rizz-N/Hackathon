import { FaPlus } from "react-icons/fa";
import {
  FiMapPin,
  FiTruck,
  FiUser,
  FiClock,
  FiThermometer,
} from "react-icons/fi";

export default function Shipment() {
  const shipmentData = [
    {
      id: "SHP-10241",
      status: "In Transit",
      origin: "Kalbe Farma DC, Cikarang",
      destination: "RS Cipto Mangunkusumo, Jakarta",
      carrier: "ColdLogistics",
      contact: "Budi Santoso",
      datetime: "2026-06-19 14:30",
      temperature: "4.6°C",
      items: 14,
      batch: "B-2841-CL",
      progress: 3,
    },
    {
      id: "SHP-10240",
      status: "Delivered",
      origin: "Pfizer Hub, Singapore",
      destination: "Hospital Pharmacy, Jakarta",
      carrier: "DHL Medical",
      contact: "—",
      datetime: "2026-06-19 09:15",
      temperature: "-69.2°C",
      items: 6,
      batch: "Air-SQ921",
      progress: 4,
    },
    {
      id: "SHP-10239",
      status: "Delayed",
      origin: "Sanbe Farma DC, Bandung",
      destination: "Apotek Sehat, Bandung",
      carrier: "Local Express",
      contact: "Andi Pratama",
      datetime: "2026-06-19 11:00",
      temperature: "23.1°C",
      items: 22,
      batch: "D-1129-LE",
      progress: 3,
    },
    {
      id: "SHP-10238",
      status: "Packed",
      origin: "Dexa Medica, Tangerang",
      destination: "RSUD Bekasi",
      carrier: "MediFreight",
      contact: "Citra Dewi",
      datetime: "2026-06-20 10:00",
      temperature: "5.1°C",
      items: 31,
      batch: "B-7782-MF",
      progress: 2,
    },
    {
      id: "SHP-10237",
      status: "Created",
      origin: "Novartis EU",
      destination: "Distribution Center, Surabaya",
      carrier: "FedEx",
      contact: "—",
      datetime: "2026-06-21 22:00",
      temperature: "6.4°C",
      items: 8,
      batch: "Air-FX102",
      progress: 1,
    },
    {
      id: "SHP-10236",
      status: "Rejected",
      origin: "GSK Indonesia",
      destination: "RS Hermina, Depok",
      carrier: "ColdLogistics",
      contact: "Dewi Lestari",
      datetime: "2026-06-18 16:00",
      temperature: "14.8°C",
      items: 12,
      batch: "B-3321-CL",
      progress: 0,
    },
  ];
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700 border-green-300";

      case "In Transit":
        return "bg-blue-100 text-blue-700 border-blue-300";

      case "Packed":
        return "bg-cyan-100 text-cyan-700 border-cyan-300";

      case "Delayed":
        return "bg-orange-100 text-orange-700 border-orange-300";

      case "Rejected":
        return "bg-red-100 text-red-700 border-red-300";

      default:
        return "bg-slate-100 text-slate-700 border-slate-300";
    }
  };
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Shipments</p>
          <p className="text-slate-500">
            End-to-end tracking with cold chain telementry, ETA, and delivery
            prof
          </p>
        </div>

        <div>
          <button className=" flex items-center text-white font-medium gap-2 bg-blue-600 hover:bg-blue-700 rounded-xl py-2 px-4">
            <FaPlus />
            <span>New shipment</span>
          </button>
        </div>
      </div>
      {/* card */}

      <div className="grid grid-cols-3 gap-4 my-5 mr-5">
        {shipmentData.map((shipment) => (
          <div
            key={shipment.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">{shipment.id}</h3>

              <span
                className={`rounded-lg border px-3 py-1 text-sm ${getStatusStyle(
                  shipment.status,
                )}`}
              >
                {shipment.status}
              </span>
            </div>

            {/* Route */}
            <div className="mt-4">
              <div className="flex gap-2 text-slate-600">
                <FiMapPin />
                <span>{shipment.origin}</span>
              </div>

              <div className="ml-6 font-medium mt-1">
                → {shipment.destination}
              </div>
            </div>

            {/* Info */}
            <div className="grid grid-cols-2 gap-y-3 mt-4 text-slate-600">
              <div className="flex items-center gap-2">
                <FiTruck />
                {shipment.carrier}
              </div>

              <div className="flex items-center gap-2">
                <FiUser />
                {shipment.contact}
              </div>

              <div className="flex items-center gap-2">
                <FiClock />
                {shipment.datetime}
              </div>

              <div className="flex items-center gap-2">
                <FiThermometer />
                {shipment.temperature}
              </div>
            </div>

            <hr className="my-4" />

            {/* Footer */}
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">
                {shipment.items} items · {shipment.batch}
              </span>

              <button className="font-semibold hover:text-blue-600">
                Track
              </button>
            </div>

            {/* Progress */}
            <div className="mt-4">
              <div className="grid grid-cols-4 gap-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1 rounded-full ${
                      step <= shipment.progress
                        ? shipment.status === "Delayed"
                          ? "bg-orange-500"
                          : "bg-blue-600"
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-4 text-[10px] text-slate-500 mt-2">
                <span>Created</span>
                <span>Packed</span>
                <span>In Transit</span>
                <span>Delivered</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
