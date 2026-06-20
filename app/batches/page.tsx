import { FaRegSnowflake } from "react-icons/fa";
import { GoShield } from "react-icons/go";

export default function batches() {
  const expiryBatches = [
    {
      batch: "B-2022-1102",
      medicine: "Ranitidine 150mg",
      manufacturer: "Bayer",
      expiry: "2024-11-10",
      countdown: -586,
      stock: 320,
      bucket: "Expired",
      action: "Quarantine",
      progress: 100,
    },
    {
      batch: "B-2023-7741",
      medicine: "Metformin 850mg",
      manufacturer: "Sanbe Farma",
      expiry: "2025-07-01",
      countdown: -353,
      stock: 4200,
      bucket: "Expired",
      action: "Quarantine",
      progress: 100,
    },
    {
      batch: "B-2023-5510",
      medicine: "Salbutamol Inhaler",
      manufacturer: "GSK",
      expiry: "2025-07-05",
      countdown: -349,
      stock: 78,
      bucket: "Expired",
      action: "Quarantine",
      progress: 100,
    },
    {
      batch: "B-2024-2210",
      medicine: "Amoxicillin 250mg",
      manufacturer: "Kalbe Farma",
      expiry: "2026-01-12",
      countdown: 110,
      stock: 820,
      bucket: "Critical",
      action: "Priority Sale",
      progress: 90,
    },
    {
      batch: "B-2024-3308",
      medicine: "Cetirizine 10mg",
      manufacturer: "Kalbe Farma",
      expiry: "2026-02-15",
      countdown: 144,
      stock: 5200,
      bucket: "Warning",
      action: "Monitor",
      progress: 75,
    },
    {
      batch: "B-2024-1182",
      medicine: "Paracetamol 500mg",
      manufacturer: "Kimia Farma",
      expiry: "2026-03-01",
      countdown: 158,
      stock: 12450,
      bucket: "Warning",
      action: "Monitor",
      progress: 70,
    },
    {
      batch: "B-2024-9050",
      medicine: "Hepatitis B Vaccine",
      manufacturer: "Bio Farma",
      expiry: "2026-04-10",
      countdown: 198,
      stock: 450,
      bucket: "Safe",
      action: "Normal",
      progress: 45,
    },
    {
      batch: "B-2024-8891",
      medicine: "COVID-19 Vaccine",
      manufacturer: "Pfizer",
      expiry: "2026-05-22",
      countdown: 240,
      stock: 3800,
      bucket: "Safe",
      action: "Normal",
      progress: 35,
    },
  ];

  const getBucketStyle = (bucket: string) => {
    switch (bucket) {
      case "Expired":
        return "bg-red-100 text-red-700 border-red-200";

      case "Critical":
        return "bg-orange-100 text-orange-700 border-orange-200";

      case "Warning":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";

      default:
        return "bg-green-100 text-green-700 border-green-200";
    }
  };
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Batch & expiry</p>
          <p className="text-slate-500">
            FEFO-prioritized batch traceability with expiry countdown, recall,
            and quarantine workflow.
          </p>
        </div>

        <div>
          <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
            <span>Configure FEFO</span>
          </button>
        </div>
      </div>
      {/* card */}
      <div className="grid grid-cols-3 gap-4 mt-5 mr-5">
        <div className="flex flex-col gap-2 rounded-2xl shadow shadow-red-500 px-4 py-2">
          <div className="text-red-700 flex gap-2 items-center font-medium">
            <GoShield />
            <p>EXPIRED</p>
          </div>
          <p className="text-4xl font-bold">11</p>
          <p className="text-slate-500 font-medium">batches require disposal</p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl shadow shadow-yellow-500 px-4 py-2">
          <div className="text-yellow-700 flex gap-2 items-center font-medium">
            <FaRegSnowflake />
            <p>≤30 days</p>
          </div>
          <p className="text-4xl font-bold">0</p>
          <p className="text-slate-500 font-medium">
            priority for FEFO routing
          </p>
        </div>

        <div className="flex flex-col gap-2 rounded-2xl shadow shadow-blue-500 px-4 py-2">
          <div className="text-blue-700 flex gap-2 items-center font-medium">
            <p>≤90 days</p>
          </div>
          <p className="text-4xl font-bold">0</p>
          <p className="text-slate-500 font-medium">monitor closely</p>
        </div>
      </div>
      {/* table */}
      <div className="overflow-hidden bg-white  my-5 mr-5 shadow shadow-slate-500 rounded-2xl">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Batch
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Medicine
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Expiry
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Countdown
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Stock
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Bucket
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                actions
              </th>
            </tr>
          </thead>

          <tbody>
            {expiryBatches.map((shipment, index) => (
              <tr
                key={index}
                className="border-b text-sm border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.batch}
                </td>

                <td className="px-2 py-5 max-w-75 flex flex-col">
                  <div className="text-slate-500">{shipment.medicine}</div>

                  <div className="font-medium text-slate-800 truncate">
                    {shipment.manufacturer}
                  </div>
                </td>

                <td className="px-2 py-5 text-slate-700">{shipment.expiry}</td>

                <td className="px-2 py-5 font-medium text-slate-800">
                  <div className="flex items-center gap-4">
                    <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-300"
                        style={{ width: `${shipment.progress}%` }}
                      />
                    </div>

                    <span className="text-sm text-slate-600">
                      {shipment.countdown < 0
                        ? `${Math.abs(shipment.countdown)}d ago`
                        : `${shipment.countdown}d left`}
                    </span>
                  </div>
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.stock}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  <span
                    className={`rounded-full border px-3 py-1 text-sm font-medium ${getBucketStyle(
                      shipment.bucket,
                    )}`}
                  >
                    {shipment.bucket}
                  </span>
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.action}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
