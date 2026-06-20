import ColdChainChart from "@/component/chart/ColdChainChart";
import { FaPowerOff, FaThermometerEmpty } from "react-icons/fa";
import { LuSettings2 } from "react-icons/lu";
import { WiHumidity } from "react-icons/wi";

export default function ColdChain() {
  const coldChainData = [
    {
      id: 1,
      name: "Cold Room A — Vaccines",
      location: "Hospital Pharmacy / Floor 2",
      status: "Healthy",
      temperature: "4.2°C",
      humidity: "38%",
      power: "OK",
      threshold: "2–8°C",
      lastUpdate: "12s ago",
    },
    {
      id: 2,
      name: "Freezer B — mRNA Storage",
      location: "Hospital Pharmacy / Cold Wing",
      status: "Healthy",
      temperature: "-68.4°C",
      humidity: "22%",
      power: "OK",
      threshold: "-80 to -60°C",
      lastUpdate: "8s ago",
    },
    {
      id: 3,
      name: "Cold Room C — Insulin",
      location: "Apotek Sehat / Main",
      status: "Warning",
      temperature: "9.1°C",
      humidity: "45%",
      power: "OK",
      threshold: "2–8°C",
      lastUpdate: "20s ago",
    },
    {
      id: 4,
      name: "Reefer Truck #14",
      location: "In transit / Jakarta → Bandung",
      status: "Critical",
      temperature: "11.8°C",
      humidity: "52%",
      power: "OK",
      threshold: "2–8°C",
      lastUpdate: "1m ago",
    },
    {
      id: 5,
      name: "Cold Room D — Backup",
      location: "Distribution Center",
      status: "Healthy",
      temperature: "5°C",
      humidity: "41%",
      power: "OK",
      threshold: "2–8°C",
      lastUpdate: "5s ago",
    },
    {
      id: 6,
      name: "Freezer F — Lab Samples",
      location: "Hospital Pharmacy / Lab",
      status: "Offline",
      temperature: "--",
      humidity: "--",
      power: "OFF",
      threshold: "-20°C",
      lastUpdate: "14m ago",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Healthy":
        return "bg-green-100 text-green-700 border-green-200";

      case "Warning":
        return "bg-amber-100 text-amber-700 border-amber-200";

      case "Critical":
        return "bg-red-100 text-red-700 border-red-200";

      case "Offline":
        return "bg-slate-100 text-slate-600 border-slate-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };
  return (
    <>
      {/* header */}
      <div className="flex justify-between pr-5 items-center">
        <div className="flex-2">
          <p className="text-2xl font-medium">Cold chain monitoring</p>
          <p className="text-slate-500">
            Real-time IOT sensor telemetry across cold rooms, freezers, and
            reefer trucks.
          </p>
        </div>

        <div>
          <button className=" flex items-center font-medium gap-2 shadow shadow-slate-500 hover:bg-slate-100 rounded-xl py-2 px-4">
            <LuSettings2 />
            <span>Treshholds</span>
          </button>
        </div>
      </div>
      {/* card */}
      <div className="grid grid-cols-3 gap-4 mt-5 mr-5">
        {coldChainData.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 flex flex-col bg-white p-5 shadow-sm gap-2"
          >
            <div className="flex items-start justify-between">
              <div className="flex-flex-col">
                <p className=" font-medium"> {item.name} </p>
                <p className="text-sm text-slate-500"> {item.location} </p>
              </div>
              <p
                className={`px-4 py-1 text-sm rounded-xl ${getStatusStyle(item.status)}`}
              >
                {item.status}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="flex flex-col gap-1 bg-slate-100 rounded-xl p-2">
                <div className="flex items-center text-sm text-slate-500">
                  <FaThermometerEmpty />
                  <p>TEMP</p>
                </div>
                <p className="text-lg font-bold">{item.temperature}</p>
              </div>
              <div className="flex flex-col gap-1 bg-slate-100 rounded-xl p-2">
                <div className="flex items-center text-sm text-slate-500">
                  <WiHumidity />
                  <p>RH</p>
                </div>
                <p className="text-lg font-bold">{item.humidity}</p>
              </div>
              <div className="flex flex-col gap-1 bg-slate-100 rounded-xl p-2">
                <div className="flex gap-2 items-center text-sm text-slate-500">
                  <FaPowerOff />
                  <p>PWR</p>
                </div>
                <p className="text-lg font-bold">{item.power}</p>
              </div>
            </div>
            <div className="flex justify-between text-slate-500 text-sm ">
              <p>
                Treshold: <span>{item.threshold}</span>
              </p>
              <p>{item.lastUpdate}</p>
            </div>
          </div>
        ))}
      </div>
      {/* temp timeline */}
      <div className=" shadow shadow-slate-500 rounded-2xl  px-5 py-4 my-5 mr-5">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex flex-col">
              <p>Temperature timeline</p>
              <p>Cold rooms (target 2-8°C) and ulra-cold freezers</p>
            </div>
          </div>
          <div className="flex gap-4">
            <p className="px-2 bg-blue-300 text-blue-700 ring ring-blue-700 text-sm rounded-lg">
              cold room
            </p>
            <p className="px-2 bg-indigo-300 text-indigo-700 ring ring-indigo-700 text-sm rounded-lg">
              freezer
            </p>
          </div>
        </div>
        {/* chart */}
        <div className="ring-1 ring-slate-300 rounded-xl h-80 text-center content-center text-2xl font-medium mt-5">
          <div>
            <ColdChainChart />
          </div>
        </div>
      </div>
    </>
  );
}
