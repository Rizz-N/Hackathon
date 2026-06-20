import { FaDownload } from "react-icons/fa";
import { LuCalendar, LuFileText } from "react-icons/lu";
import { TbTriangle } from "react-icons/tb";

export default function Compliance() {
  const complianceReports = [
    {
      id: "RPT-2026-W24-CC",
      report: "Cold Chain Compliance — Week 24",
      type: "Cold Chain",
      period: "Jun 9 – Jun 15, 2026",
      score: 98.4,
      signer: "Dr. Rina Hartono",
      status: "Signed",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W24-SA",
      report: "Stock Audit — Hospital Pharmacy",
      type: "Stock Audit",
      period: "Jun 1 – Jun 15, 2026",
      score: 99.1,
      signer: null,
      status: "Pending Review",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W23-BT",
      report: "Batch Traceability — Vaccines",
      type: "Traceability",
      period: "Q2 2026",
      score: 100,
      signer: "Auditor BPOM",
      status: "Signed",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W23-EX",
      report: "Expired Medicine Disposal",
      type: "Expiry",
      period: "May 2026",
      score: 96.7,
      signer: "Dr. Rina Hartono",
      status: "Signed",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W22-RC",
      report: "Recall Report — Ranitidine 150mg",
      type: "Recall",
      period: "Jun 2 – Jun 8, 2026",
      score: 100,
      signer: "Dr. Rina Hartono",
      status: "Submitted",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W22-CC",
      report: "Cold Chain Compliance — Week 22",
      type: "Cold Chain",
      period: "May 26 – Jun 1, 2026",
      score: 97.2,
      signer: "Dr. Rina Hartono",
      status: "Signed",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W21-SA",
      report: "Warehouse Stock Audit",
      type: "Stock Audit",
      period: "May 2026",
      score: 98.8,
      signer: "Internal Auditor",
      status: "Signed",
      exportType: "PDF",
    },
    {
      id: "RPT-2026-W21-VC",
      report: "Vaccine Distribution Compliance",
      type: "Compliance",
      period: "May 2026",
      score: 99.5,
      signer: "Auditor BPOM",
      status: "Signed",
      exportType: "PDF",
    },
  ];
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Signed":
        return "bg-green-100 text-green-700 border-green-300";

      case "Pending Review":
        return "bg-amber-100 text-amber-700 border-amber-300";

      case "Submitted":
        return "bg-sky-100 text-sky-700 border-sky-300";

      default:
        return "bg-slate-100 text-slate-700 border-slate-300";
    }
  };
  const complianceSummary = [
    {
      title: "Compliance Score",
      value: "98.4%",
      trend: "+0.8%",
    },
    {
      title: "Signed Reports",
      value: "6",
      trend: "+2",
    },
    {
      title: "Pending Reviews",
      value: "1",
      trend: "-1",
    },
    {
      title: "Traceability Rate",
      value: "100%",
      trend: "+0%",
    },
  ];
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center gap-4">
        <div className="flex-2">
          <p className="text-2xl font-medium">Compliance Reporting</p>
          <p className="text-slate-500">
            Audit-reply report with digital signature and BPOM-aligned template.
          </p>
        </div>

        <div>
          <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
            <LuCalendar />
            <span>Schedule</span>
          </button>
        </div>
        <div>
          <button className=" flex items-center text-white font-medium gap-2 bg-blue-600 hover:bg-blue-700 rounded-xl py-2 px-4">
            <LuFileText />
            <span>Treshholds</span>
          </button>
        </div>
      </div>
      {/* summary card */}
      <div className="grid grid-cols-4 gap-3 mr-5 mt-5">
        <div className="flex flex-col gap-2 shadow shadow-slate-500 rounded-2xl px-4 py-2">
          <p className="uppercase text-slate-500 text-sm font-medium">
            Compiance Score
          </p>
          <p className="text-4xl font-medium">98.6%</p>
          <div className="flex items-center gap-2 text-sm text-green-700">
            <TbTriangle />
            <p>0.4 vs last month</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 shadow shadow-slate-500 rounded-2xl px-4 py-2">
          <p className="uppercase text-slate-500 text-sm font-medium">
            Report Signed
          </p>
          <p className="text-4xl font-medium">142</p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <p>YTD 2026</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 shadow shadow-slate-500 rounded-2xl px-4 py-2">
          <p className="uppercase text-slate-500 text-sm font-medium">
            open violation
          </p>
          <p className="text-4xl font-medium">1</p>
          <div className="flex items-center gap-2 text-sm text-yellow-700">
            <p>Reefer truck #12 incident</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 shadow shadow-slate-500 rounded-2xl px-4 py-2">
          <p className="uppercase text-slate-500 text-sm font-medium">
            Next audit
          </p>
          <p className="text-4xl font-medium">
            <span>12</span>d
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <p>BPOM Q2 riview</p>
          </div>
        </div>
      </div>
      {/* report section */}
      <div className="overflow-hidden bg-white  my-5 mr-5 shadow shadow-slate-500 rounded-2xl">
        <div className="my-5 px-5">
          <p className="text-2xl font-medium">Reports</p>
          <p className="text-sm font-medium text-slate-500">
            Generate,sign, and export PDF / CSW / EXCEL
          </p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                ID
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Report
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Type
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Period
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Score
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Signer
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Export
              </th>
            </tr>
          </thead>

          <tbody>
            {complianceReports.map((shipment, index) => (
              <tr
                key={index}
                className="border-b text-sm border-slate-100 hover:bg-slate-50 transition-colors"
              >
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.id}
                </td>

                <td className="px-2 py-5 max-w-75 flex flex-col">
                  {shipment.report}
                </td>

                <td className="px-2 py-5 text-slate-700">{shipment.type}</td>

                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.period}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.score}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.signer}
                </td>
                <td className="px-2 py-5 font-medium text-slate-800">
                  {shipment.status}
                </td>
                <td>
                  <button className="flex items-center gap-3 hover:ring hover:ring-slate-500 px-4 -y2 rounded-lg">
                    <FaDownload />
                    PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
